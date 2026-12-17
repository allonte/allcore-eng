import { type FormEvent, useEffect, useRef, useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import {
  createRecordBaseline,
  getChangedRecords,
  parseWorkspaceRecords,
  type WorkspaceRecord,
} from "@/lib/allcoreWorkspaceSync";

const CLIENTS_KEY = "allcore-clients";
const DOCUMENTS_KEY = "allcore-docs";

function restoreRecord(id: string, value: Json): WorkspaceRecord {
  const record = typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
  return { ...record, id };
}

async function loadWorkspace() {
  const [clientsResult, documentsResult] = await Promise.all([
    supabase.from("allcore_clients").select("id, record"),
    supabase.from("allcore_documents").select("id, client_id, record"),
  ]);

  if (clientsResult.error) throw clientsResult.error;
  if (documentsResult.error) throw documentsResult.error;

  const clients = (clientsResult.data ?? []).map((row) => restoreRecord(row.id, row.record));
  const documents = (documentsResult.data ?? []).map((row) => {
    const record = restoreRecord(row.id, row.record);
    return { ...record, clientId: record.clientId ?? row.client_id };
  });

  return { clients, documents };
}

function toJson(record: WorkspaceRecord): Json {
  return JSON.parse(JSON.stringify(record)) as Json;
}

async function storeClient(record: WorkspaceRecord) {
  const existing = await supabase.from("allcore_clients").select("id").eq("id", record.id).maybeSingle();
  if (existing.error) throw existing.error;

  const result = existing.data
    ? await supabase.from("allcore_clients").update({ record: toJson(record) }).eq("id", record.id)
    : await supabase.from("allcore_clients").insert({ id: record.id, record: toJson(record) });
  if (result.error) throw result.error;
}

async function storeDocument(record: WorkspaceRecord) {
  const clientId = typeof record.clientId === "string" ? record.clientId : "";
  if (!clientId) throw new Error("A document must be linked to a client before it can be saved.");

  const existing = await supabase.from("allcore_documents").select("id").eq("id", record.id).maybeSingle();
  if (existing.error) throw existing.error;

  const row = { client_id: clientId, record: toJson(record) };
  const result = existing.data
    ? await supabase.from("allcore_documents").update(row).eq("id", record.id)
    : await supabase.from("allcore_documents").insert({ id: record.id, ...row });
  if (result.error) throw result.error;
}

export default function InternalWorkspace() {
  const [authReady, setAuthReady] = useState(false);
  const [session, setSession] = useState<Awaited<ReturnType<typeof supabase.auth.getSession>>["data"]["session"]>(null);
  const [workspaceReady, setWorkspaceReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [syncStatus, setSyncStatus] = useState("Connected to Cloud");
  const [authMessage, setAuthMessage] = useState("");
  const [authMode, setAuthMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [authMessageType, setAuthMessageType] = useState<"error" | "status">("error");
  const [pending, setPending] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const baselineRef = useRef({ clients: new Map<string, string>(), documents: new Map<string, string>() });
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthMessage(error.message);
      setSession(data.session);
      setAuthReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
      setAuthMessage("");
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;

    if (!session) {
      setWorkspaceReady(false);
      setLoadError("");
      localStorage.removeItem(CLIENTS_KEY);
      localStorage.removeItem(DOCUMENTS_KEY);
      return () => {
        active = false;
      };
    }

    setWorkspaceReady(false);
    setLoadError("");
    setSyncStatus("Loading shared records…");

    loadWorkspace()
      .then(({ clients, documents }) => {
        if (!active) return;
        baselineRef.current = {
          clients: createRecordBaseline(clients),
          documents: createRecordBaseline(documents),
        };
        localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
        localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(documents));
        setSyncStatus("All changes saved");
        setWorkspaceReady(true);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoadError(error instanceof Error ? error.message : "Could not load shared records.");
      });

    return () => {
      active = false;
    };
  }, [session?.user.id, loadAttempt]);

  useEffect(() => {
    if (!session || !workspaceReady) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const syncChanges = async () => {
      const clients = parseWorkspaceRecords(localStorage.getItem(CLIENTS_KEY));
      const documents = parseWorkspaceRecords(localStorage.getItem(DOCUMENTS_KEY));
      const changedClients = getChangedRecords(clients, baselineRef.current.clients);
      const changedDocuments = getChangedRecords(documents, baselineRef.current.documents);

      if (changedClients.length === 0 && changedDocuments.length === 0) return;

      setSyncStatus("Saving changes…");
      try {
        for (const client of changedClients) await storeClient(client);
        for (const document of changedDocuments) await storeDocument(document);

        const latest = await loadWorkspace();
        baselineRef.current = {
          clients: createRecordBaseline(latest.clients),
          documents: createRecordBaseline(latest.documents),
        };
        localStorage.setItem(CLIENTS_KEY, JSON.stringify(latest.clients));
        localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(latest.documents));
        setSyncStatus("All changes saved");
      } catch (error) {
        setSyncStatus(error instanceof Error ? `Cloud save failed: ${error.message}` : "Cloud save failed.");
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key !== CLIENTS_KEY && event.key !== DOCUMENTS_KEY) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        saveQueueRef.current = saveQueueRef.current.then(syncChanges, syncChanges);
      }, 180);
    };

    window.addEventListener("storage", onStorage);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("storage", onStorage);
    };
  }, [session?.user.id, workspaceReady]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setAuthMessage("");
    setAuthMessageType("error");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthMessage(error.message);
    setPending(false);
  };

  const handleSignUp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setAuthMessage("");
    setAuthMessageType("error");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setAuthMessage("The passwords do not match.");
      setPending(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/internal` },
    });

    if (error) {
      setAuthMessage(error.message);
    } else if (data.session) {
      setAuthMessageType("status");
      setAuthMessage("Your account is ready. Opening the staff workspace…");
    } else {
      setAuthMessageType("status");
      setAuthMessage("Account created. Check your email to confirm your address, then sign in.");
    }

    setPending(false);
  };

  const handlePasswordReset = async () => {
    const email = String(new FormData(document.querySelector("#staff-sign-in") as HTMLFormElement).get("email") ?? "").trim();
    if (!email) {
      setAuthMessage("Enter your staff email address first.");
      return;
    }

    setPending(true);
    setAuthMessageType("error");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/internal`,
    });
    setAuthMessage(error ? error.message : "If that staff account exists, a password reset email has been sent.");
    setPending(false);
  };

  const handleSignOut = async () => {
    await saveQueueRef.current;
    const { error } = await supabase.auth.signOut();
    if (error) setAuthMessage(error.message);
  };

  if (!authReady) {
    return <main className="grid min-h-svh place-items-center bg-background text-sm text-muted-foreground">Checking staff access…</main>;
  }

  if (!session) {
    return (
      <main className="grid min-h-svh place-items-center bg-muted/40 px-5 py-10">
        <section className="w-full max-w-sm border border-border bg-background p-7 shadow-sm">
          <div className="mb-7 border-b border-border pb-5">
            <BrandLogo className="h-9 w-auto object-contain" />
            <h1 className="mt-5 text-2xl font-semibold text-foreground">Staff workspace</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {authMode === "sign-in" ? "Sign in with your staff account." : "Create an account to access the staff workspace."}
            </p>
          </div>
          {authMode === "sign-in" ? (
            <form id="staff-sign-in" className="space-y-4" onSubmit={handleSignIn}>
              <div className="space-y-2">
                <Label htmlFor="staff-email">Email address</Label>
                <Input id="staff-email" name="email" type="email" autoComplete="username" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-password">Password</Label>
                <Input id="staff-password" name="password" type="password" autoComplete="current-password" required />
              </div>
              {authMessage && <p role={authMessageType} className={`text-sm ${authMessageType === "error" ? "text-destructive" : "text-primary"}`}>{authMessage}</p>}
              <Button className="w-full" type="submit" disabled={pending}>
                {pending ? "Please wait…" : "Sign in"}
              </Button>
              <Button className="w-full" type="button" variant="ghost" onClick={handlePasswordReset} disabled={pending}>
                Reset password
              </Button>
              <p className="pt-2 text-center text-sm text-muted-foreground">
                New to the staff workspace?{" "}
                <button type="button" className="font-semibold text-primary underline-offset-4 hover:underline" onClick={() => { setAuthMessage(""); setAuthMode("sign-up"); }}>
                  Create account
                </button>
              </p>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleSignUp}>
              <div className="space-y-2">
                <Label htmlFor="staff-signup-email">Email address</Label>
                <Input id="staff-signup-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-signup-password">Password</Label>
                <Input id="staff-signup-password" name="password" type="password" autoComplete="new-password" minLength={8} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-confirm-password">Confirm password</Label>
                <Input id="staff-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required />
              </div>
              {authMessage && <p role={authMessageType} className={`text-sm ${authMessageType === "error" ? "text-destructive" : "text-primary"}`}>{authMessage}</p>}
              <Button className="w-full" type="submit" disabled={pending}>
                {pending ? "Please wait…" : "Create account"}
              </Button>
              <p className="pt-2 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <button type="button" className="font-semibold text-primary underline-offset-4 hover:underline" onClick={() => { setAuthMessage(""); setAuthMode("sign-in"); }}>
                  Sign in
                </button>
              </p>
            </form>
          )}
        </section>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="grid min-h-svh place-items-center bg-background px-5 text-center">
        <section className="max-w-md space-y-4">
          <h1 className="font-display text-xl font-semibold text-foreground">Couldn’t load the shared workspace</h1>
          <p role="alert" className="text-sm text-muted-foreground">{loadError}</p>
          <Button onClick={() => setLoadAttempt((attempt) => attempt + 1)}>Try again</Button>
          <Button variant="ghost" onClick={handleSignOut}>Sign out</Button>
        </section>
      </main>
    );
  }

  if (!workspaceReady) {
    return <main className="grid min-h-svh place-items-center bg-background text-sm text-muted-foreground">Loading shared records…</main>;
  }

  return (
    <main className="flex min-h-svh flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <img src="/codalink-mark.png" alt="" className="size-7 shrink-0 object-contain" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-foreground">codalink staff workspace</p>
            <p role="status" className="truncate text-xs text-muted-foreground">{syncStatus}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleSignOut}>
          <LogOut aria-hidden="true" />
          <span className="hidden sm:inline">Sign out</span>
        </Button>
      </header>
      <iframe
        ref={iframeRef}
        title="codalink client and document workspace"
        className="h-[calc(100svh-3.5rem)] w-full border-0"
        src="/allcore-internal/workspace.html"
        onLoad={() => iframeRef.current?.contentWindow?.postMessage({ type: "allcore-workspace-authorized" }, window.location.origin)}
      />
    </main>
  );
}

import { useEffect } from "react";

const workspacePath = "/allcore-internal/index.html";

export default function InternalWorkspace() {
  useEffect(() => {
    window.location.replace(workspacePath);
  }, []);

  return (
    <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.25em] text-primary">ALLCORE ENGINEERING</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-foreground">Opening the staff workspace…</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          If you are not redirected, <a className="font-semibold text-primary underline" href={workspacePath}>open the internal workspace</a>.
        </p>
      </div>
    </main>
  );
}

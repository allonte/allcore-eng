CREATE TABLE public.allcore_clients (
  id text PRIMARY KEY,
  record jsonb NOT NULL CHECK (jsonb_typeof(record) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.allcore_clients TO authenticated;
GRANT ALL ON public.allcore_clients TO service_role;
ALTER TABLE public.allcore_clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated staff manage ALLCORE clients"
  ON public.allcore_clients
  FOR ALL
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE TABLE public.allcore_documents (
  id text PRIMARY KEY,
  client_id text NOT NULL,
  record jsonb NOT NULL CHECK (jsonb_typeof(record) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.allcore_documents TO authenticated;
GRANT ALL ON public.allcore_documents TO service_role;
ALTER TABLE public.allcore_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated staff manage ALLCORE documents"
  ON public.allcore_documents
  FOR ALL
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE TABLE public.allcore_workspace_settings (
  workspace_key text PRIMARY KEY DEFAULT 'main' CHECK (workspace_key = 'main'),
  initialized_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.allcore_workspace_settings TO authenticated;
GRANT ALL ON public.allcore_workspace_settings TO service_role;
ALTER TABLE public.allcore_workspace_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated staff manage ALLCORE workspace settings"
  ON public.allcore_workspace_settings
  FOR ALL
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
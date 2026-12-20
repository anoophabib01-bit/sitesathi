/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  readonly VITE_WA_PHONE_NUMBER_ID: string
  readonly VITE_WA_ACCESS_TOKEN: string
  readonly VITE_WA_BUSINESS_ACCOUNT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

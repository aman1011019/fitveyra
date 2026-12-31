/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FITVEYRA_APK_URL?: string;
  readonly VITE_FITVEYRA_APP_VERSION?: string;
  readonly VITE_FITVEYRA_SUPPORT_EMAIL?: string;
  readonly VITE_FITVEYRA_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

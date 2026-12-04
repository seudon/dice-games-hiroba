/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Cloudflare Web Analytics のトークン。未設定なら計測スクリプトを出力しない */
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
  /** Google Search Console の所有権確認コード。未設定なら検証メタタグを出力しない */
  readonly PUBLIC_GSC_VERIFICATION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

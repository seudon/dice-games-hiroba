// src/lib/site.ts
// サイト全体で共有する定数。レイアウトと固定ページから参照する。

/** サイト名 */
export const SITE_TITLE = 'サイコロゲーム広場';

/** description を指定しないページで使う既定の説明文 */
export const DEFAULT_DESCRIPTION =
  'サイコロゲームのルール、記録表、ブラウザゲームを提供するサイト';

/** シェア画像（public/ogp.png）の寸法。og:image:width / height に出力する */
export const OGP_IMAGE = {
  path: 'ogp.png',
  width: 1200,
  height: 630,
} as const;

/** 運営者の表示名 */
export const OPERATOR_NAME = 'seudon';

/**
 * 問い合わせフォーム（Google フォーム想定）のURL。
 *
 * URLが決まるまでは null のままにする。null の間、画面には「準備中」と表示され、
 * リンクは出力されない。仮のURLを入れないこと。
 */
export const CONTACT_FORM_URL: string | null = null;

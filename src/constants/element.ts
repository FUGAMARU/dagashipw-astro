/**
 * @file 要素に関する定数
 */

/** サイドバー要素のID */
export const SIDEBAR_ID = "sidebar"

/** サイドバーがスクロール可能な時に表示するオーバーレイのID */
export const SIDEBAR_SCROLLABLE_OVERLAY_ID = "sidebar-scrollable-overlay"

/** サイドバーを一番下までスクロールするボタンのID */
export const SIDEBAR_SCROLL_TO_BOTTOM_BUTTON_ID = "sidebar-scroll-to-bottom-button"

/** コメント表示要素に付けるIDの接頭辞 */
export const COMMENT_ELEMENT_ID_PREFIX = "comment-"

/** キーワード入力欄のname属性の値 */
export const KEYWORD_INPUT_NAME = "keyword"

/** Inserter要素のID */
export const INSERTER_CONTAINER_ID = "inserter-wrapper"

/** コードブロック関連要素のIDの接頭辞 */
export const CODE_BLOCK_ID_PREFIX = {
  container: "code-block-",
  copyButton: "copy-button-",
  copyIndicator: "copy-indicator-",
  copyIcon: "copy-icon-",
  checkIcon: "check-icon-"
} as const

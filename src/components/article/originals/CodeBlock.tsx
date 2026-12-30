import clsx from "clsx"

import styles from "@/components/article/originals/CodeBlock.module.css"
import { IconCheckCircle } from "@/components/parts/svg/IconCheckCircle"
import { IconCopy } from "@/components/parts/svg/IconCopy"
import { CODE_BLOCK_ID_PREFIX } from "@/constants/element"

import type { getLanguageInfo } from "@/components/article/originals/CodeBlockWrapper.helpers"

/** ハイライト済みのコードとラベルの表示情報 */
type Props = {
  /**
   * コードブロック本体のID
   * 1つのページに複数のコードブロックが配置されるうるのでIDを取っている
   */
  id: string
  /** Shikiが生成したコードブロックのHTML */
  highlightedHtml: string
  /** コピーする元のコード */
  code: string
  /** 言語ラベルと配色 */
  languageInfo: ReturnType<typeof getLanguageInfo>
}

/** 記事とStorybookで共有するコードブロックのマークアップ */
export const CodeBlock = ({ id, highlightedHtml, code, languageInfo }: Props) => (
  <div className={styles.codeBlock} id={id}>
    <div className={styles.header}>
      <div className={styles.language} style={{ backgroundColor: languageInfo.themeColor }}>
        <span className={clsx(styles.text, languageInfo.isLabelWhite && styles.White)}>
          {languageInfo.label}
        </span>
      </div>

      <button
        className={styles.copy}
        hidden
        id={`${CODE_BLOCK_ID_PREFIX.copyButton}${id}`}
        type="button"
        value={JSON.stringify(code)}
      >
        <span className={styles.icon} id={`${CODE_BLOCK_ID_PREFIX.copyIndicator}${id}`}>
          <span className={styles.symbol} id={`${CODE_BLOCK_ID_PREFIX.copyIcon}${id}`}>
            <IconCopy />
          </span>
          <span
            className={clsx(styles.symbol, styles.Check)}
            hidden
            id={`${CODE_BLOCK_ID_PREFIX.checkIcon}${id}`}
          >
            <IconCheckCircle />
          </span>
        </span>
      </button>
    </div>

    <div className={styles.content} dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
  </div>
)

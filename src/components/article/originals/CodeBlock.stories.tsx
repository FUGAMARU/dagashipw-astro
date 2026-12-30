import { useEffect, useId, useState } from "react"

import { CodeBlock } from "@/components/article/originals/CodeBlock"
import {
  getLanguageInfo,
  getHighlightCodeBlockHtml
} from "@/components/article/originals/CodeBlockWrapper.helpers"
import { CODE_BLOCK_ID_PREFIX } from "@/constants/element"

import type { Meta, StoryObj } from "@storybook/react-vite"

/** Props */
type PreviewProps = {
  /** 言語キーワードと表示情報 */
  languageInfo: ReturnType<typeof getLanguageInfo> & { keyword: string }
  /** コードの本文 */
  code: string
}

const meta: Meta<typeof CodeBlock> = {
  component: CodeBlock,
  tags: ["autodocs"],
  args: { id: undefined, highlightedHtml: undefined, code: undefined, languageInfo: undefined },
  argTypes: {
    id: { control: "text" },
    highlightedHtml: { control: "text" },
    code: { control: "text" }
  }
}

export default meta
type Story = StoryObj<PreviewProps>

const CodeBlockPreview = ({ code, languageInfo }: PreviewProps) => {
  const id = `${CODE_BLOCK_ID_PREFIX.container}${useId()}`
  const [highlightedHtml, setHighlightedHtml] = useState("")
  const { keyword } = languageInfo

  useEffect(() => {
    let active = true

    void getHighlightCodeBlockHtml(keyword, code).then(html => {
      if (active) {
        setHighlightedHtml(html)
      }
    })

    return () => {
      active = false
    }
  }, [code, keyword])

  return (
    <CodeBlock code={code} highlightedHtml={highlightedHtml} id={id} languageInfo={languageInfo} />
  )
}

const codeBlockPreview = {
  argTypes: { code: { control: "text" } },
  parameters: { controls: { exclude: ["id", "highlightedHtml"] } },
  /** コード本文をハイライトしてから表示する */
  render: args => <CodeBlockPreview {...args} />
} satisfies Pick<Story, "argTypes" | "parameters" | "render">

export const Primary: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "typescript",
      ...getLanguageInfo("typescript")
    },
    code: `const arr = Array.from({length: 10}, (_, i) => i + 1);
const sum = arr.reduce((acc, elm) => acc + elm);
console.log(sum) // 55`
  }
}

export const Python: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "python",
      ...getLanguageInfo("python")
    },
    code: `def greet(name):
    print(f"Hello, {name}!")

greet("World")  # Hello, World!`
  }
}

export const Java: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "java",
      ...getLanguageInfo("java")
    },
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`
  }
}

export const Cpp: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "cpp",
      ...getLanguageInfo("cpp")
    },
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`
  }
}

export const Ruby: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "ruby",
      ...getLanguageInfo("ruby")
    },
    code: `def greet(name)
  puts "Hello, #{name}!"
end

greet("World") # Hello, World!`
  }
}

export const Kotlin: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "kotlin",
      ...getLanguageInfo("kotlin")
    },
    code: `fun greet(name: String) {
    println("Hello, $name!")
}

greet("World") // Hello, World!`
  }
}

export const Svelte: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "svelte",
      ...getLanguageInfo("svelte")
    },
    code: `<script>
  let name = "World";
</script>

<h1>Hello, {name}!</h1>`
  }
}

export const Go: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "go",
      ...getLanguageInfo("go")
    },
    code: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`
  }
}

export const PlainText: Story = {
  ...codeBlockPreview,
  args: {
    languageInfo: {
      keyword: "plaintext",
      ...getLanguageInfo("plaintext")
    },
    code: `これはプレーンテキストです。
  インデント付きの行

<sample> & "quoted text"`
  }
}

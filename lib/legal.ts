export type LegalBlock =
  | { type: "p"; text: string }
  | {
      type: "list"
      intro?: string
      items: readonly string[]
      after?: string
    }
  | {
      type: "labeled-list"
      intro?: string
      items: readonly { label: string; body: string }[]
    }
  | {
      type: "labeled"
      items: readonly { title: string; body: string }[]
    }

export type LegalSection = {
  n: number
  title: string
  blocks: readonly LegalBlock[]
}

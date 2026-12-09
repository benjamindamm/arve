export type ContentBlock = {name: string; md: string}
export type ContentPage = {
  slug: string
  title: string
  pageType: 'overview' | 'foundation' | 'layout' | 'pattern' | 'component'
  summary: string
  synonyms?: string[]
  component?: string
  example?: string
  blocks: ContentBlock[]
}

export const md = (...lines: string[]) => lines.join('\n')
export const text = (name: string, value: string): ContentBlock => ({name, md: value})

/** Stable data carried by a workflow specimen in a Markdown section. */
export type WorkflowBlock = {
  blockType: 'workflowStudy'
  title: string
  summary: string
  steps: {
    key: string
    title: string
    description: string
    next?: string | null
    tone: 'normal' | 'attention' | 'success'
    id?: string | null
  }[]
  caption: string
  source: string
  blockId?: string | null
  sectionKey?: string | null
  id?: string | null
  blockName?: string | null
}

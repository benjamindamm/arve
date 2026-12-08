import type {Block} from 'payload'

/** Published semantic text for one block; every contributed block needs a readable agent alternative. */
export type BlockSemantic = (block: {blockType: string} & Record<string, unknown>) => string
export type BlockSchemaContribution = {
  /** Payload block slug; must also be declared in the module's blocks ownership list. */
  slug: string
  definition: Block
  semantic: BlockSemantic
}

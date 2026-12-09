/**
 * Variant keys that are also Tailwind utility names.
 *
 * These keys live in a file excluded from `@source`, so Tailwind does not
 * generate accidental global utilities such as `.outline` from the key name.
 * The classes themselves remain in the component files and are scanned there.
 */
export const OUTLINE = 'outline' as const

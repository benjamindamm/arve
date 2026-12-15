import React, { useEffect, useRef, useState } from 'react'
import {
  createEditor,
  $getSelection,
  $setSelection,
  $isRangeSelection,
  $createParagraphNode,
  FORMAT_TEXT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
  CAN_UNDO_COMMAND,
  CAN_REDO_COMMAND,
  COMMAND_PRIORITY_HIGH,
  PASTE_COMMAND,
  DROP_COMMAND,
} from 'lexical'
import { registerRichText, HeadingNode, $createHeadingNode, $isHeadingNode } from '@lexical/rich-text'
import {
  registerList,
  ListItemNode,
  ListNode,
  INSERT_UNORDERED_LIST_COMMAND,
  INSERT_ORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
} from '@lexical/list'
import { LinkNode, $toggleLink } from '@lexical/link'
import { $setBlocksType } from '@lexical/selection'
import { createEmptyHistoryState, registerHistory } from '@lexical/history'
import {
  $convertFromMarkdownString,
  $convertToMarkdownString,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  ITALIC_STAR,
  ITALIC_UNDERSCORE,
  HEADING,
  LINK,
  UNORDERED_LIST,
  ORDERED_LIST,
} from '@lexical/markdown'
import { Bold, Italic, List, ListOrdered, Heading2, Link2, Undo2, Redo2, Check } from 'lucide-react'
import { IconButton, Notice } from '../client/shared'

const formats = [
  HEADING,
  UNORDERED_LIST,
  ORDERED_LIST,
  BOLD_STAR,
  BOLD_UNDERSCORE,
  ITALIC_STAR,
  ITALIC_UNDERSCORE,
  LINK,
]
export function RichText({ source, onChange }) {
  const root = useRef()
  const ref = useRef()
  const update = useRef()
  update.current = onChange
  const [issue, fail] = useState('')
  const [undo, enableUndo] = useState(false),
    [redo, enableRedo] = useState(false)
  const [link, setLink] = useState(null)
  useEffect(() => {
    const editor = (ref.current = createEditor({
      namespace: 'ArveParagraph',
      nodes: [HeadingNode, ListNode, ListItemNode, LinkNode],
      theme: { text: { bold: 'strong', italic: 'italic' } },
      onError: () => fail('Dieses Format bitte extern bearbeiten.'),
    }))
    editor.setRootElement(root.current)
    const cleanup = [
      registerRichText(editor),
      registerList(editor),
      registerHistory(editor, createEmptyHistoryState(), 350, undefined, undefined, 50),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (value) => {
          enableUndo(value)
          return false
        },
        COMMAND_PRIORITY_HIGH,
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (value) => {
          enableRedo(value)
          return false
        },
        COMMAND_PRIORITY_HIGH,
      ),
      editor.registerCommand(
        PASTE_COMMAND,
        (event) => {
          event.preventDefault()
          const selection = $getSelection()
          if ($isRangeSelection(selection))
            selection.insertRawText(event.clipboardData?.getData('text/plain') ?? '')
          return true
        },
        COMMAND_PRIORITY_HIGH,
      ),
      editor.registerCommand(
        DROP_COMMAND,
        (event) => {
          event.preventDefault()
          return true
        },
        COMMAND_PRIORITY_HIGH,
      ),
    ]
    editor.update(
      () => {
        $convertFromMarkdownString(source, formats)
        $setSelection(null)
      },
      { discrete: true },
    )
    const initial = editor.getEditorState().read(() => $convertToMarkdownString(formats))
    cleanup.push(
      editor.registerUpdateListener(({ editorState, dirtyElements, dirtyLeaves }) => {
        if (!dirtyElements.size && !dirtyLeaves.size) return
        const text = editorState.read(() => $convertToMarkdownString(formats))
        update.current(text === initial ? source : text)
      }),
    )
    return () => {
      cleanup.forEach((fn) => fn())
      editor.setRootElement(null)
    }
  }, [source])
  const run = (type) => {
    const editor = ref.current
    editor.focus(() => {
      if (type === 'undo' || type === 'redo')
        editor.dispatchCommand(type === 'undo' ? UNDO_COMMAND : REDO_COMMAND)
      else if (type === 'bold' || type === 'italic') editor.dispatchCommand(FORMAT_TEXT_COMMAND, type)
      else
        editor.update(() => {
          const selection = $getSelection()
          if (!$isRangeSelection(selection)) return
          const parent = selection.anchor.getNode().getTopLevelElement()
          if (type === 'heading')
            $setBlocksType(selection, () =>
              $isHeadingNode(parent) ? $createParagraphNode() : $createHeadingNode('h2'),
            )
          else if (type === 'link') {
            const element = selection.anchor.getNode().getParent()
            setLink({ selection: selection.clone(), url: element?.getURL?.() ?? '' })
          } else
            editor.dispatchCommand(
              parent instanceof ListNode
                ? REMOVE_LIST_COMMAND
                : type === 'list'
                  ? INSERT_UNORDERED_LIST_COMMAND
                  : INSERT_ORDERED_LIST_COMMAND,
            )
        })
    })
  }
  return (
    <>
      <div className="toolbar" role="group" aria-label="Text formatieren">
        {[
          [Bold, 'Fett', 'bold'],
          [Italic, 'Kursiv', 'italic'],
          [Heading2, 'Überschrift', 'heading'],
          [List, 'Aufzählung', 'list'],
          [ListOrdered, 'Nummerierung', 'number'],
          [Link2, 'Link', 'link'],
          [Undo2, 'Rückgängig', 'undo', !undo],
          [Redo2, 'Wiederholen', 'redo', !redo],
        ].map(([Icon, label, key, disabled]) => (
          <IconButton
            title={label}
            key={key}
            disabled={disabled}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => run(key)}
          >
            <Icon />
          </IconButton>
        ))}
      </div>
      {link && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const value = e.target.elements.href.value.trim()
            if (
              value &&
              (!/^(?:https?:\/\/|#|(?:\.\.\/)*[\w-]+(?:\/[\w-]+)*\.md(?:#|$))/.test(value) ||
                /[<>\s]/.test(value))
            ) {
              fail('Bitte eine Webadresse oder einen Handbuchlink angeben.')
              return
            }
            ref.current.update(() => {
              const selection = link.selection.clone()
              $setSelection(selection)
              if (selection.isCollapsed() && value && !link.url) selection.insertText(value)
              if (selection.isCollapsed() && value && !link.url) {
                const node = selection.anchor.getNode()
                node.select?.(Math.max(0, selection.anchor.offset - value.length), selection.anchor.offset)
              }
              $toggleLink(value || null)
            })
            fail('')
            setLink(null)
          }}
        >
          <label>
            Linkziel
            <input autoFocus name="href" placeholder="https://…" defaultValue={link.url} />
          </label>
          <div className="bulk">
            <button type="button" onClick={() => setLink(null)}>
              Abbrechen
            </button>
            <button>
              <Check />
              Anwenden
            </button>
          </div>
        </form>
      )}
      <div
        ref={root}
        className="rich"
        role="textbox"
        aria-label="Text korrigieren"
        aria-multiline="true"
        contentEditable
        suppressContentEditableWarning
        spellCheck
      />
      {issue && <Notice bad>{issue}</Notice>}
    </>
  )
}

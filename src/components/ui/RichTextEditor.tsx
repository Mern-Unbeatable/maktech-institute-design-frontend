"use client";

import { Extension } from "@tiptap/core";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Plus,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
} from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface RichTextEditorProps {
  value?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
  className?: string;
  minHeightClassName?: string;
  /**
   * `full` = all controls (course forms). `basic` = marks, lists, text colour and font size only
   * (admin e-book form, matching the Create E-book design).
   */
  toolbar?: "full" | "basic";
  "aria-label"?: string;
}

const FONT_SIZES = [12, 14, 16, 18, 20, 24, 28, 32] as const;
const DEFAULT_FONT_SIZE = 14;

const TEXT_COLORS = [
  "#121212",
  "#374151",
  "#697076",
  "#FD640F",
  "#CD0000",
  "#047857",
  "#1D4ED8",
  "#7C3AED",
] as const;

/** Tab nests a list item; Shift+Tab lifts it (ul/ol inside ul/ol). */
const ListNestingShortcuts = Extension.create({
  name: "listNestingShortcuts",
  addKeyboardShortcuts() {
    return {
      Tab: () => this.editor.commands.sinkListItem("listItem"),
      "Shift-Tab": () => this.editor.commands.liftListItem("listItem"),
    };
  },
});

/** Font-size mark via TextStyle (`font-size: Npx`). */
const FontSize = Extension.create({
  name: "fontSize",
  addOptions() {
    return { types: ["textStyle"] };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: (element: HTMLElement) =>
              element.style.fontSize.replace(/['"]+/g, "") || null,
            renderHTML: (attributes: { fontSize?: string | null }) => {
              if (!attributes.fontSize) return {};
              return { style: `font-size: ${attributes.fontSize}` };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setFontSize:
        (fontSize: string) =>
        ({ chain }) =>
          chain().setMark("textStyle", { fontSize }).run(),
      unsetFontSize:
        () =>
        ({ chain }) =>
          chain().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run(),
    };
  },
});

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    fontSize: {
      setFontSize: (fontSize: string) => ReturnType;
      unsetFontSize: () => ReturnType;
    };
  }
}

function ToolbarButton({
  active,
  disabled,
  hidden,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  hidden?: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  if (hidden) return null;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group/tooltip relative flex size-7 cursor-pointer items-center justify-center rounded-[4px] text-[#374151] transition-colors",
        active ? "bg-[#E5E7EB]" : "hover:bg-[#E5E7EB]/70",
        disabled && "cursor-not-allowed opacity-40 hover:bg-transparent",
      )}
    >
      {children}
      <span
        role="tooltip"
        className="font-plus-jakarta-sans pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[#111111] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/tooltip:opacity-100 group-focus-visible/tooltip:opacity-100"
      >
        {label}
      </span>
    </button>
  );
}

function ToolbarDivider({ hidden }: { hidden?: boolean }) {
  if (hidden) return null;
  return <span className="mx-1 h-4 w-px shrink-0 bg-[#E5E7EB]" aria-hidden="true" />;
}

function getCurrentFontSize(editor: Editor): number {
  const attrs = editor.getAttributes("textStyle") as { fontSize?: string | null };
  const raw = attrs.fontSize;
  if (!raw) return DEFAULT_FONT_SIZE;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : DEFAULT_FONT_SIZE;
}

function stepFontSize(editor: Editor, direction: 1 | -1) {
  const current = getCurrentFontSize(editor);
  let index = FONT_SIZES.findIndex((size) => size === current);
  if (index === -1) {
    index = FONT_SIZES.findIndex((size) => size > current);
    if (index === -1) {
      index = FONT_SIZES.length - 1;
    } else if (direction < 0) {
      index = Math.max(0, index - 1);
    }
  } else {
    index = Math.min(FONT_SIZES.length - 1, Math.max(0, index + direction));
  }
  const next = FONT_SIZES[index] ?? DEFAULT_FONT_SIZE;
  editor.chain().focus().setFontSize(`${next}px`).run();
}

function setLink(editor: Editor) {
  const previous = editor.getAttributes("link").href as string | undefined;
  const url = window.prompt("Enter URL", previous ?? "https://");
  if (url === null) return;
  const trimmed = url.trim();
  if (trimmed === "") {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    return;
  }
  editor.chain().focus().extendMarkRange("link").setLink({ href: trimmed }).run();
}

/**
 * TipTap rich-text editor with full formatting controls.
 * LAYOUT: Multi-group toolbar (`bg-[#F7F7F5] border-b`) + editable body.
 */
export function RichTextEditor({
  value = "",
  onChange,
  placeholder,
  className,
  minHeightClassName = "min-h-[100px]",
  toolbar = "full",
  "aria-label": ariaLabel,
}: RichTextEditorProps) {
  const [, rerender] = useState(0);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
      TextStyle,
      Color,
      FontSize,
      Highlight.configure({ multicolor: false }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "rich-text-link" },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Placeholder.configure({
        placeholder: placeholder ?? "",
        emptyEditorClass: "is-editor-empty",
      }),
      ListNestingShortcuts,
    ],
    content: value,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: cn(
          "font-manrope px-2.5 py-2 text-sm text-[#121212]",
          minHeightClassName,
        ),
        ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange?.(current.getHTML());
    },
    onSelectionUpdate: () => {
      rerender((n) => n + 1);
    },
    onTransaction: () => {
      rerender((n) => n + 1);
    },
  });

  useEffect(() => {
    if (!editor || editor.isFocused) return;
    const current = editor.getHTML();
    if (value !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) return null;

  const isBasic = toolbar === "basic";
  const canSink = editor.can().sinkListItem("listItem");
  const canLift = editor.can().liftListItem("listItem");
  const fontSize = getCurrentFontSize(editor);
  const activeColor =
    (editor.getAttributes("textStyle").color as string | undefined) ?? "#121212";

  return (
    <div
      className={cn(
        "rich-text-editor overflow-visible rounded-[4px] border border-black/20 bg-white",
        className,
      )}
    >
      <div className="relative z-10 flex flex-wrap items-center gap-0.5 overflow-visible rounded-t-[4px] border-b border-[#DDDDDD] bg-[#F7F7F5] px-3 py-2">
        <ToolbarButton
          label="Undo"
          hidden={isBasic}
          disabled={!editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2 className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Redo"
          hidden={isBasic}
          disabled={!editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2 className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider hidden={isBasic} />

        <ToolbarButton
          label="Heading 1"
          hidden={isBasic}
          active={editor.isActive("heading", { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        >
          <Heading1 className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Heading 2"
          hidden={isBasic}
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Heading 3"
          hidden={isBasic}
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider hidden={isBasic} />

        <ToolbarButton
          label="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-3.5" strokeWidth={2.5} />
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Decrease font size"
          disabled={fontSize <= FONT_SIZES[0]!}
          onClick={() => stepFontSize(editor, -1)}
        >
          <Minus className="size-3.5" />
        </ToolbarButton>
        <label
          className="group/tooltip relative mx-0.5 flex h-7 items-center"
          title="Font size"
        >
          <span className="sr-only">Font size</span>
          <select
            value={fontSize}
            onChange={(e) => {
              editor.chain().focus().setFontSize(`${e.target.value}px`).run();
            }}
            className="font-plus-jakarta-sans h-7 cursor-pointer rounded-[4px] border border-transparent bg-transparent px-1 text-xs text-[#374151] outline-none hover:bg-[#E5E7EB]/70 focus:border-[#D1D5DB]"
          >
            {FONT_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}px
              </option>
            ))}
          </select>
          <span
            role="tooltip"
            className="font-plus-jakarta-sans pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[#111111] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/tooltip:opacity-100"
          >
            Font size
          </span>
        </label>
        <ToolbarButton
          label="Increase font size"
          disabled={fontSize >= FONT_SIZES[FONT_SIZES.length - 1]!}
          onClick={() => stepFontSize(editor, 1)}
        >
          <Plus className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider />

        <label
          className="group/tooltip relative flex size-7 cursor-pointer items-center justify-center rounded-[4px] hover:bg-[#E5E7EB]/70"
          title="Text color"
        >
          <span className="sr-only">Text color</span>
          <span className="flex flex-col items-center leading-none">
            <span className="font-plus-jakarta-sans text-[11px] font-semibold text-[#374151]">
              A
            </span>
            <span
              className="mt-0.5 h-0.5 w-3.5 rounded-full"
              style={{ backgroundColor: activeColor }}
            />
          </span>
          <input
            type="color"
            value={activeColor}
            onChange={(e) => {
              editor.chain().focus().setColor(e.target.value).run();
            }}
            className="absolute inset-0 cursor-pointer opacity-0"
            title="Text color"
          />
          <span
            role="tooltip"
            className="font-plus-jakarta-sans pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[#111111] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/tooltip:opacity-100"
          >
            Text color
          </span>
        </label>
        <div className={isBasic ? "hidden" : "hidden items-center gap-0.5 sm:flex"}>
          {TEXT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={`Text color ${color}`}
              title={`Text color ${color}`}
              onClick={() => editor.chain().focus().setColor(color).run()}
              className={cn(
                "group/tooltip relative size-3.5 cursor-pointer rounded-full border border-black/10",
                activeColor.toLowerCase() === color.toLowerCase() &&
                  "ring-1 ring-[#FD640F] ring-offset-1",
              )}
              style={{ backgroundColor: color }}
            >
              <span
                role="tooltip"
                className="font-plus-jakarta-sans pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[#111111] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover/tooltip:opacity-100"
              >
                Text color
              </span>
            </button>
          ))}
        </div>
        <ToolbarButton
          label="Highlight"
          hidden={isBasic}
          active={editor.isActive("highlight")}
          onClick={() => editor.chain().focus().toggleHighlight().run()}
        >
          <Highlighter className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Ordered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Indent list (nest)"
          hidden={isBasic}
          disabled={!canSink}
          onClick={() => editor.chain().focus().sinkListItem("listItem").run()}
        >
          <IndentIncrease className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Outdent list"
          hidden={isBasic}
          disabled={!canLift}
          onClick={() => editor.chain().focus().liftListItem("listItem").run()}
        >
          <IndentDecrease className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider hidden={isBasic} />

        <ToolbarButton
          label="Align left"
          hidden={isBasic}
          active={editor.isActive({ textAlign: "left" })}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Align center"
          hidden={isBasic}
          active={editor.isActive({ textAlign: "center" })}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Align right"
          hidden={isBasic}
          active={editor.isActive({ textAlign: "right" })}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="size-3.5" />
        </ToolbarButton>

        <ToolbarDivider hidden={isBasic} />

        <ToolbarButton
          label="Add link"
          hidden={isBasic}
          active={editor.isActive("link")}
          onClick={() => setLink(editor)}
        >
          <Link2 className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Remove link"
          hidden={isBasic}
          disabled={!editor.isActive("link")}
          onClick={() => editor.chain().focus().unsetLink().run()}
        >
          <Unlink className="size-3.5" />
        </ToolbarButton>
        <ToolbarButton
          label="Clear formatting"
          hidden={isBasic}
          onClick={() =>
            editor.chain().focus().unsetAllMarks().clearNodes().run()
          }
        >
          <RemoveFormatting className="size-3.5" />
        </ToolbarButton>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

"use client";

import { useId, useRef, useState } from "react";

import Markdown from "@/components/Markdown";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
};

type Tool = {
  label: string;
  title: string;
  wrap: [string, string];
  /** Вмъква се в началото на реда, а не около избраното. */
  linePrefix?: boolean;
};

const TOOLS: Tool[] = [
  { label: "Ж", title: "Удебелено", wrap: ["**", "**"] },
  { label: "H2", title: "Подзаглавие", wrap: ["## ", ""], linePrefix: true },
  { label: "•", title: "Списък", wrap: ["- ", ""], linePrefix: true },
  { label: "1.", title: "Номериран списък", wrap: ["1. ", ""], linePrefix: true },
  { label: "❝", title: "Цитат", wrap: ["> ", ""], linePrefix: true },
  { label: "🔗", title: "Връзка", wrap: ["[", "](https://)"] },
];

/**
 * Текстово поле с няколко бутона и преглед на живо. Редакторът не учи
 * Markdown — вижда резултата веднага, точно както ще изглежда на сайта.
 */
export default function MarkdownField({
  label,
  value,
  onChange,
  rows = 14,
  hint,
}: Props) {
  const id = useId();
  const ref = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  function apply(tool: Tool) {
    const el = ref.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end);
    const [open, close] = tool.wrap;

    let next: string;
    let caret: number;

    if (tool.linePrefix) {
      // Намираме началото на реда и слагаме знака там.
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      next = value.slice(0, lineStart) + open + value.slice(lineStart);
      caret = start + open.length;
    } else {
      next = value.slice(0, start) + open + selected + close + value.slice(end);
      caret = selected ? start + open.length + selected.length + close.length : start + open.length;
    }

    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={id} className="mono text-slate">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="mono link-underline"
        >
          {preview ? "Редактиране" : "Преглед"}
        </button>
      </div>

      {preview ? (
        <div className="mt-2 min-h-[12rem] border border-hairline bg-card p-6">
          {value.trim() ? (
            <Markdown>{value}</Markdown>
          ) : (
            <p className="mono text-slate">Празно.</p>
          )}
        </div>
      ) : (
        <>
          <div className="mt-2 flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <button
                key={tool.label}
                type="button"
                title={tool.title}
                onClick={() => apply(tool)}
                className="mono border border-hairline px-3 py-1 text-ink transition-colors hover:border-ink"
              >
                {tool.label}
              </button>
            ))}
          </div>

          <textarea
            id={id}
            ref={ref}
            rows={rows}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="mt-2 w-full border border-ink bg-card px-4 py-3 font-mono text-[0.95rem] leading-relaxed text-ink"
          />
        </>
      )}

      {hint && <p className="mono mt-2 text-slate">{hint}</p>}
    </div>
  );
}

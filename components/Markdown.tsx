import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { children: string };

/**
 * Минимален рендер на Markdown, вързан към типографията на сайта.
 * Съдържанието идва от полетата body_bg / body_en в Supabase.
 */
export default function Markdown({ children }: Props) {
  return (
    <div className="text-lead">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-14 text-h2 first:mt-0">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-10 text-h3 text-ink">{children}</h3>
          ),
          p: ({ children }) => <p className="mt-6">{children}</p>,
          strong: ({ children }) => (
            <strong className="font-bold text-ink">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a href={href} className="link-underline">
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mt-6 list-disc space-y-2 pl-6 marker:text-signal">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mt-6 list-decimal space-y-2 pl-6 marker:text-signal">
              {children}
            </ol>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mt-10 border-l-[3px] border-signal pl-6 text-ink">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="mt-12 border-hairline" />,
          code: ({ children }) => (
            <code className="bg-ink/5 px-1.5 py-0.5 font-mono text-[0.9em]">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="mono border-b border-ink py-3 pr-6 text-ink">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-hairline py-3 pr-6 align-top">
              {children}
            </td>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

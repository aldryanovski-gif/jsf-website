import type { ReactNode } from "react";

type Props = {
  label: string;
  heading: ReactNode;
  action?: ReactNode;
  className?: string;
};

/** Надлиния в mono + заглавие H2 — повтарящата се шапка на секциите. */
export default function SectionHead({
  label,
  heading,
  action,
  className,
}: Props) {
  return (
    <div
      className={[
        "flex flex-wrap items-end justify-between gap-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div>
        <p className="mono text-signal-deep">{label}</p>
        <h2 className="mt-4 text-h2">{heading}</h2>
      </div>
      {action}
    </div>
  );
}

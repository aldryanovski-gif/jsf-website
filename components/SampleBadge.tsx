type Props = { label: string };

/**
 * Малък етикет за примерно съдържание. Без фон, само косъмна рамка —
 * държи се като редакционна бележка, а не като предупреждение.
 */
export default function SampleBadge({ label }: Props) {
  return (
    <span className="mono inline-block border border-hairline px-2 py-1 text-slate">
      {label}
    </span>
  );
}

type Props = {
  number: string;
  title: string;
  text: string;
};

export default function ProgramCard({ number, title, text }: Props) {
  return (
    <article className="bracketed h-full border-t-[3px] border-ink bg-card/60 p-8 pt-10 transition-colors hover:bg-card">
      <p className="mono text-slate">{number}</p>
      <h3 className="mt-6 text-h3 text-ink">{title}</h3>
      <p className="mt-4 leading-relaxed">{text}</p>
    </article>
  );
}

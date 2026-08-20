type Props = {
  text: string;
  attribution: string;
};

/** Тъмна лента с цитат, рамкиран от две статични теракотени скоби. */
export default function QuoteBand({ text, attribution }: Props) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-site px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <figure className="bracket-static mx-auto max-w-[880px] px-8 py-10 sm:px-14 sm:py-12">
          <blockquote className="text-h2 text-paper">
            <p>{text}</p>
          </blockquote>
          <figcaption className="mono mt-8 text-signal-soft">
            {attribution}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

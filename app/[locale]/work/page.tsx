import type { Metadata } from "next";

import Reveal from "@/components/Reveal";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

function resolve(locale: string): Locale {
  return isLocale(locale) ? locale : "bg";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const active = resolve(locale);
  const dict = getDictionary(active);
  return {
    title: dict.work.metaTitle,
    description: dict.work.metaDescription,
    alternates: alternates(active, "work"),
  };
}

export default async function WorkPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  const t = dict.work;

  return (
    <>
      <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="mono text-signal-deep">{t.label}</p>
        <h1 className="mt-4 text-h2">{t.heading}</h1>
        <p className="mt-8 max-w-[760px] text-lead">{t.lead}</p>
      </section>

      {t.programs.map((program) => (
        <Reveal
          as="section"
          key={program.number}
          className="border-t border-hairline"
        >
          <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="grid gap-12 mid:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="mono text-signal-deep">{program.number}</p>
                <h2 className="mt-4 text-h2">{program.title}</h2>
              </div>

              <div className="max-w-[680px]">
                <p className="text-lead text-ink">{program.lead}</p>

                <div className="mt-8 space-y-6 text-lead">
                  {program.paragraphs.map((text) => (
                    <p key={text.slice(0, 24)}>{text}</p>
                  ))}
                </div>

                <ul className="mt-10 border-t border-hairline">
                  {program.items.map((item) => (
                    <li
                      key={item}
                      className="mono border-b border-hairline py-4 text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </>
  );
}

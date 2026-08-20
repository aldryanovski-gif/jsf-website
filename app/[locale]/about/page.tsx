import type { Metadata } from "next";
import Image from "next/image";

import ProgramCard from "@/components/ProgramCard";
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
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: alternates(active, "about"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(resolve(locale));
  const t = dict.about;

  return (
    <>
      <section className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="mono text-signal-deep">{t.label}</p>
        <h1 className="mt-4 text-h2">{t.heading}</h1>
        <p className="mt-8 max-w-[760px] text-lead">{t.lead}</p>
      </section>

      <Reveal as="section" className="border-t border-hairline">
        <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 mid:grid-cols-[1fr_1.6fr]">
            <h2 className="text-h2">{t.mission.heading}</h2>
            <div className="max-w-[680px] space-y-6 text-lead">
              {t.mission.paragraphs.map((text) => (
                <p key={text.slice(0, 24)}>{text}</p>
              ))}
            </div>
          </div>

          <div className="relative mt-16 aspect-[16/9] bg-ink lg:mt-24">
            <Image
              src={t.mission.image}
              alt={t.mission.imageAlt}
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="border-t border-hairline">
        <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <h2 className="text-h2">{t.principles.heading}</h2>
          <div className="mt-14 grid gap-8 mid:grid-cols-3">
            {t.principles.items.map((item) => (
              <ProgramCard
                key={item.number}
                number={item.number}
                title={item.title}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Екипът и документите се появяват сами, щом бъдат добавени в messages/*.json. */}
      {t.team.members.length > 0 && (
        <Reveal as="section" className="border-t border-hairline">
          <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <h2 className="text-h2">{t.team.heading}</h2>
            <ul className="mt-14 grid gap-8 mid:grid-cols-3">
              {t.team.members.map((member: { name: string; role: string }) => (
                <li key={member.name} className="border-t-[3px] border-ink pt-6">
                  <p className="text-h3 text-ink">{member.name}</p>
                  <p className="mono mt-3 text-slate">{member.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      {t.documents.items.length > 0 && (
        <Reveal as="section" className="border-t border-hairline">
          <div className="mx-auto max-w-site px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <h2 className="text-h2">{t.documents.heading}</h2>
            <ul className="mt-12 max-w-[760px]">
              {t.documents.items.map((doc: { title: string; url: string }) => (
                <li key={doc.url} className="border-b border-hairline">
                  <a
                    href={doc.url}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span className="text-h3 text-ink group-hover:text-signal-deep">
                      {doc.title}
                    </span>
                    <span className="mono text-slate">PDF →</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </>
  );
}

import type { CSSProperties } from "react";
import { landing } from "../../../config/landing";
import { profiles, type ProfileId } from "../../../config/quiz";
import { Reveal, Section, type Tone } from "../shared";

/** Quem vem do quiz vê o título do próprio resultado; os demais, o título padrão. */
export function Identification({ tone, profile }: { tone: Tone; profile: ProfileId | null }) {
  const c = landing.identification;
  return (
    <Section id="identificacao" tone={tone} labelledBy="ident-title">
      <div className="container-page">
        {/* computador: título e fecho à esquerda, os pensamentos "flutuando" à direita */}
        <div className="mx-auto max-w-[760px] lg:grid lg:max-w-none lg:grid-cols-[5fr_6fr] lg:gap-x-20 xl:gap-x-28">
          <Reveal className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <h2 id="ident-title" className="t-h2 max-w-[20ch]">
              {profile ? profiles[profile].title : c.title}
            </h2>
          </Reveal>

          <ul className="mt-8 space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:space-y-5 lg:self-center">
            {c.thoughts.map((t, i) => (
              <Reveal
                as="li"
                key={t}
                i={i}
                className={i === 1 ? "md:ml-10 lg:ml-14" : i === 2 ? "md:ml-20 lg:ml-28" : ""}
              >
                {/* o balanço fica no filho: o <li> já usa `translate` ao revelar */}
                <div
                  className="bob flex items-center gap-4 rounded-(--radius-card) border border-line bg-white/80 px-5 py-4 shadow-(--shadow-soft) md:px-6 md:py-5 lg:gap-5 lg:rounded-[20px] lg:px-8 lg:py-7"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span aria-hidden className="font-serif text-[34px] leading-none text-accent lg:text-[44px]">
                    “
                  </span>
                  <span className="font-serif text-[18px] italic leading-snug md:text-[20px] lg:text-[24px]">{t}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal i={3} className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="mt-8 text-[17px] font-medium leading-relaxed md:text-lg lg:mt-7 lg:text-[21px]">{c.after}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

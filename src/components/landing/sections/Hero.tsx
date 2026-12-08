import type { CSSProperties } from "react";
import { BadgeCheck, BedDouble, Clock, Feather, Infinity as InfinityIcon, ShieldCheck, type LucideIcon } from "lucide-react";
import { landing } from "../../../config/landing";
import { guarantee, media } from "../../../config/site";
import { fill } from "../../../lib/format";
import { routes } from "../../../lib/routes";
import { ButtonLink } from "../../ui/Button";
import { Emphasis } from "../../ui/Emphasis";
import { jumpTo } from "../shared";

const benefitIcons: Record<(typeof landing.hero.benefits)[number]["icon"], LucideIcon> = {
  guarantee: ShieldCheck,
  lying: BedDouble,
  easy: Feather,
  lifetime: InfinityIcon,
  once: BadgeCheck,
  duration: Clock,
};

export function Hero() {
  const h = landing.hero;
  const m = media.mockup;
  const benefits = h.benefits.filter((b) => b.enabled);

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-canvas" data-hero>
      <HeroArt />
      {/* Celular/tablet: coluna única centralizada (título, texto, mockup, CTA, benefícios).
          Computador (≥1024px): duas colunas: texto à esquerda, mockup grande à direita. */}
      <div className="container-wide pb-[clamp(72px,9vw,128px)] pt-[84px] sm:pt-[clamp(88px,9vw,132px)] lg:pb-[clamp(88px,8vw,128px)] lg:pt-[clamp(72px,7vw,112px)]">
        <div className="mx-auto max-w-[680px] text-center lg:grid lg:max-w-none lg:grid-cols-[minmax(0,5fr)_minmax(0,6.2fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:items-start lg:gap-x-10 lg:text-left xl:gap-x-16">
          <div className="lg:col-start-1 lg:row-start-2">
            <h1 id="hero-title" className="t-h1 t-hero hero-title mx-auto max-w-[15ch] md:max-w-[17ch] lg:mx-0 lg:max-w-none">
              <Emphasis text={h.title} markClass="hero-accent hero-in" plainClass="hero-in inline-block" />
            </h1>

            {/* descrição discreta: sans menor, entrelinha aberta, coluna estreita */}
            <p
              className="hero-in mx-auto mt-9 max-w-[32ch] text-[16px] leading-[1.7] text-sage-ink md:mt-11 md:max-w-[42ch] md:text-[17px] lg:mx-0 lg:mt-8 lg:max-w-[38ch] lg:text-[19px]"
              style={{ "--d": 420 } as CSSProperties}
            >
              <Emphasis text={h.body} markClass="font-semibold text-brand" />
            </p>
          </div>

          {/* Mockup do portal (celular, tablet e computador) entre a descrição e o CTA */}
          <div className="relative mt-8 md:mt-10 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center">
            <span aria-hidden className="aura art-drift pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block" />
            <div className="hero-mock-in" style={{ "--d": 300 } as CSSProperties}>
              <div className="art-float">
                <img
                  src={routes.asset(`${m.image}-800.webp`)}
                  srcSet={[400, 800, 1200].map((w) => `${routes.asset(`${m.image}-${w}.webp`)} ${w}w`).join(", ")}
                  sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, (min-width: 768px) 680px, calc(100vw - 32px)"
                  width={1536}
                  height={1024}
                  alt={m.alt}
                  decoding="async"
                  className="mx-auto aspect-[3/2] w-full lg:w-[104%] lg:max-w-none"
                  data-hero-mockup
                />
              </div>
            </div>
          </div>

          <div className="lg:col-start-1 lg:row-start-3">
            <div className="hero-in mx-auto mt-8 w-full max-w-[400px] md:mt-10 lg:mx-0 lg:mt-10 lg:max-w-[340px]" style={{ "--d": 560 } as CSSProperties}>
              <ButtonLink href="#planos" size="lg" arrow full onClick={jumpTo("planos")}>
                {h.cta}
              </ButtonLink>
            </div>

            {benefits.length > 0 && (
              <ul
                className="hero-in mx-auto mt-9 grid max-w-[460px] grid-cols-2 gap-x-4 gap-y-5 sm:max-w-[600px] sm:grid-cols-4 sm:gap-3 lg:mx-0 lg:mt-12 lg:max-w-[460px] lg:grid-cols-2 lg:gap-x-8 lg:gap-y-4"
                style={{ "--d": 700 } as CSSProperties}
                aria-label="Benefícios"
              >
                {benefits.map((b) => {
                  const Icon = benefitIcons[b.icon];
                  return (
                    <li
                      key={b.icon}
                      className="flex items-center gap-2.5 text-left text-[13.5px] font-medium leading-tight text-brand sm:flex-col sm:gap-1.5 sm:px-1 sm:text-center sm:text-[14px] sm:[text-wrap:balance] lg:flex-row lg:gap-3 lg:px-0 lg:text-left lg:text-[15px]"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage/30 lg:size-10">
                        <Icon aria-hidden className="size-[18px]" strokeWidth={1.7} />
                      </span>
                      {fill(b.label, { dias: guarantee.days })}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Arte do hero: luas em linha fina que se desenham ao abrir a página e depois respiram
 * devagar, com um brilho sálvia à deriva e leve paralaxe ao rolar. Só SVG/CSS, sem imagens.
 * (`pathLength=1` deixa o traço se desenhar com dasharray 1, sem calcular o perímetro.)
 */
function HeroArt() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="hero-parallax absolute inset-0">
        {/* brilhos suaves nos cantos: dão profundidade ao creme sem cor forte */}
        <span className="halo art-drift absolute -left-[12%] top-[8%] hidden aspect-square w-[44%] rounded-full opacity-60 lg:block" />

        <div className="art-breathe absolute left-1/2 top-[-140px] h-[600px] w-[600px] -translate-x-1/2 sm:top-[-180px] sm:h-[860px] sm:w-[860px] lg:left-[27%] lg:top-1/2 lg:h-[1020px] lg:w-[1020px] lg:-translate-y-1/2">
          <svg className="h-full w-full text-line/70" viewBox="0 0 200 200" fill="none">
            <circle className="ring-draw" pathLength="1" cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.35" />
            <circle className="ring-draw ring-draw-late" pathLength="1" cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="0.3" opacity="0.8" />
          </svg>
        </div>

        <svg className="art-float absolute right-[6%] top-10 hidden h-28 w-28 text-sage md:block lg:right-[4%] lg:top-[88px] lg:h-32 lg:w-32" viewBox="0 0 128 128" fill="none">
          <path className="ring-draw ring-draw-late" pathLength="1" d="M70.31 10.38A54 54 0 1 0 117.89 67.46A44 44 0 1 1 70.31 10.38Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}

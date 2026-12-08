import { landing } from "../../../config/landing";
import { media } from "../../../config/site";
import { routes } from "../../../lib/routes";
import { Reveal, Section, type Tone } from "../shared";

/** Vídeo do portal (sem áudio). Controles nativos: tempo, velocidade e tela cheia. */
export function Video({ tone }: { tone: Tone }) {
  const v = media.video;
  return (
    <Section id="video" tone={tone} labelledBy="video-title">
      <div className="container-page">
        <div className="mx-auto max-w-[560px] text-center">
          <Reveal>
            <h2 id="video-title" className="t-h2 mx-auto max-w-[20ch]">
              {landing.video.title}
            </h2>
          </Reveal>
          {/* o celular ganha luas em volta (a do meio gira devagar): mesma linguagem da hero */}
          <Reveal pop i={1} className="relative mx-auto mt-7 w-full max-w-[340px] md:mt-9 lg:mt-14 lg:max-w-[380px]">
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-0 hidden aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2 lg:block">
              <span className="halo absolute inset-[22%] rounded-full" />
              <svg className="art-spin absolute inset-0 h-full w-full text-sage-deep/25" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.8 2.4" strokeLinecap="round" />
              </svg>
              <svg className="art-breathe absolute inset-[9%] h-[82%] w-[82%] text-line" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.3" />
              </svg>
            </div>
          <video
            src={routes.asset(v.src)}
            poster={routes.asset(v.poster)}
            width={720}
            height={1280}
            controls
            playsInline
            muted
            preload="metadata"
            controlsList="nodownload"
            aria-label={v.label}
            className="relative mx-auto aspect-[9/16] w-full rounded-[22px] border border-line bg-brand shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] lg:rounded-[28px] lg:shadow-[0_40px_80px_-36px_rgba(25,47,51,0.55)]"
            data-hero-video
          />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

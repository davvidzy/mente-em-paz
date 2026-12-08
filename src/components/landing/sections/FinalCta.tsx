import { landing } from "../../../config/landing";
import { ButtonLink } from "../../ui/Button";
import { Logo } from "../../ui/Logo";
import { jumpTo, Reveal, Section } from "../shared";

export function FinalCta() {
  const c = landing.finalCta;
  return (
    <Section id="cta-final" tone="dark" labelledBy="cta-final-title" className="overflow-hidden">
      {/* luz sálvia no centro e luas que giram bem devagar, em sentidos opostos */}
      <span aria-hidden className="art-drift pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(1100px,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(closest-side, rgb(165 185 169 / 0.2), rgb(165 185 169 / 0.06) 55%, transparent 100%)" }} />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 lg:h-[980px] lg:w-[980px]">
        <svg className="art-spin absolute inset-0 h-full w-full text-white/[0.07]" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.4" strokeDasharray="0.8 2.6" strokeLinecap="round" />
          <circle cx="100" cy="100" r="74" stroke="currentColor" strokeWidth="0.5" opacity="0.8" />
        </svg>
        <svg className="art-spin-rev absolute inset-[16%] h-[68%] w-[68%] text-white/[0.06]" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="146" cy="30" r="3" fill="currentColor" />
        </svg>
      </div>
      <div className="container-page relative">
        <Reveal pop className="mx-auto max-w-[720px] text-center">
          <Logo variant="symbol" height={56} inverse decorative lazy className="mx-auto size-14" />
          <h2 id="cta-final-title" className="t-h2 mx-auto mt-8 max-w-[22ch] text-white lg:mt-10">
            {c.title}
          </h2>
          <div className="mx-auto mt-9 w-full max-w-[400px]">
            <ButtonLink href="#planos" variant="light" size="lg" arrow full onClick={jumpTo("planos")}>
              {c.cta}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

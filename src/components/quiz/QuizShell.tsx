import type { ReactNode } from "react";
import { Logo } from "../ui/Logo";

/**
 * Moldura das telas do quiz: logo no topo, conteúdo centralizado, fundo sereno.
 * `fit`: exatamente a altura da tela (100dvh), sem rolagem — usado no resultado.
 */
export function QuizShell({ children, top, fit }: { children: ReactNode; top?: ReactNode; fit?: boolean }) {
  return (
    <div className={`relative isolate flex flex-col overflow-hidden ${fit ? "h-dvh" : "min-h-dvh"}`}>
      <Backdrop />
      <header className={`container-page flex shrink-0 items-center justify-center ${fit ? "h-16 sm:h-20" : "h-[72px] sm:h-20"}`}>
        <Logo height={30} className="step-in h-[30px] w-auto sm:h-8" />
      </header>
      {top}
      <main className={`container-page flex min-h-0 flex-1 flex-col ${fit ? "pb-[max(16px,env(safe-area-inset-bottom))]" : "pb-12 sm:pb-16"}`}>
        <div className="mx-auto flex w-full max-w-[560px] flex-1 flex-col">{children}</div>
      </main>
    </div>
  );
}

/** Formas orgânicas muito suaves (linhas finas de lua), sem brilhos ou gradientes chamativos. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* brilhos suaves à deriva (só no computador, onde há espaço vazio dos lados) */}
      <span className="halo art-drift absolute -left-[8%] top-[18%] hidden aspect-square w-[38%] rounded-full opacity-70 lg:block" />
      <span className="aura art-drift absolute -right-[6%] bottom-[-6%] hidden aspect-square w-[34%] rounded-full opacity-60 lg:block" style={{ animationDelay: "-8s" }} />
      <div className="art-breathe absolute -right-40 -top-36 h-[520px] w-[520px] sm:-right-24 sm:-top-28 sm:h-[640px] sm:w-[640px] lg:-right-[18%] lg:-top-[26%] lg:h-[860px] lg:w-[860px]">
        <svg className="h-full w-full text-line" viewBox="0 0 200 200" fill="none">
          <circle className="ring-draw" pathLength="1" cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.6" />
          <circle className="ring-draw ring-draw-late" pathLength="1" cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.5" opacity="0.7" />
        </svg>
      </div>
      <svg
        className="art-float absolute -bottom-48 -left-44 h-[460px] w-[460px] text-accent/45 sm:-bottom-40 sm:-left-28 lg:-bottom-[22%] lg:-left-[6%] lg:h-[640px] lg:w-[640px]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          className="ring-draw ring-draw-late"
          pathLength="1"
          d="M118 8a92 92 0 1 0 74 110"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

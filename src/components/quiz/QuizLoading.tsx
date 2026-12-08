import type { CSSProperties, RefObject } from "react";
import { quizLoading } from "../../config/quiz";
import { Logo } from "../ui/Logo";
import { QuizShell } from "./QuizShell";

export function QuizLoading({ headingRef }: { headingRef: RefObject<HTMLHeadingElement | null> }) {
  return (
    <QuizShell>
      <section className="flex flex-1 flex-col items-center justify-center gap-7 py-16 text-center" aria-busy="true">
        <div className="relative grid size-24 place-items-center">
          {/* ondas que se abrem a partir do símbolo e respiração (DS: 0,92 → 1,06 em 2,4s) */}
          {[0, 1].map((i) => (
            <span key={i} aria-hidden className="ripple absolute inset-0 rounded-full border border-sage-deep/40" style={{ "--i": i } as CSSProperties} />
          ))}
          <span aria-hidden className="pulse absolute inset-0 rounded-full bg-sage/25" />
          <Logo variant="symbol" height={56} decorative className="relative size-14" />
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="step-in t-h3" role="status" style={{ "--d": 150 } as CSSProperties}>
          {quizLoading}
        </h1>
      </section>
    </QuizShell>
  );
}

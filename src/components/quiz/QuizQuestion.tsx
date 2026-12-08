import { useState, type CSSProperties, type RefObject } from "react";
import { ChevronLeft, Check } from "lucide-react";
import { questions, quizIntro } from "../../config/quiz";
import { QuizShell } from "./QuizShell";

interface Props {
  index: number;
  selected?: string;
  onAnswer: (optionId: string) => void;
  onBack: () => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export function QuizQuestion({ index, selected, onAnswer, onBack, headingRef }: Props) {
  const q = questions[index];
  const total = questions.length;
  const [picked, setPicked] = useState<string | undefined>(selected);
  const progress = ((index + (picked ? 1 : 0)) / total) * 100;

  const top = (
    <div className="container-page">
      <div className="mx-auto flex min-h-11 w-full max-w-[560px] items-center justify-between gap-4">
        {index > 0 ? (
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-[15px] font-medium text-sage-deep transition-colors hover:text-brand"
          >
            <ChevronLeft aria-hidden className="size-[18px]" strokeWidth={2} />
            Voltar
          </button>
        ) : (
          <p className="whitespace-nowrap text-[14px] font-medium text-sage-deep">{quizIntro.info}</p>
        )}
        <p className="whitespace-nowrap text-[14px] font-medium tabular-nums text-sage-deep" aria-live="polite">
          <span className="sr-only">Pergunta </span>
          {index + 1} de {total}
        </p>
      </div>
      <div
        className="mx-auto mt-2 h-1 w-full max-w-[560px] overflow-hidden rounded-full bg-line/80"
        role="progressbar"
        aria-label="Progresso do quiz"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={index + (picked ? 1 : 0)}
      >
        <div
          className="mp-bar h-full rounded-full bg-brand"
          style={{ width: `${Math.max(progress, 4)}%` }}
        />
      </div>
    </div>
  );

  return (
    <QuizShell top={top}>
      <section className="flex flex-1 flex-col pt-10 sm:justify-center sm:pb-10 sm:pt-12">
        <h1 ref={headingRef} tabIndex={-1} className="step-in t-h2 max-w-[22ch]">
          {q.title}
        </h1>
        <fieldset className="mt-8 sm:mt-10 lg:mt-12">
          <legend className="sr-only">{q.title}</legend>
          <ul className="flex flex-col gap-3">
            {q.options.map((o, i) => {
              const active = picked === o.id;
              return (
                <li key={o.id} className="step-in" style={{ "--d": 120 + i * 90 } as CSSProperties}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setPicked(o.id);
                      onAnswer(o.id);
                    }}
                    className={`group flex min-h-16 w-full items-center gap-4 rounded-(--radius-card) border px-5 py-4 text-left text-[16.5px] leading-snug transition-[background-color,border-color,box-shadow,translate] duration-300 ease-(--ease-calm) sm:text-[17px] lg:min-h-[72px] lg:px-6 lg:text-[18px] ${
                      active
                        ? "border-brand bg-white shadow-(--shadow-soft)"
                        : "border-line bg-white/70 hover:-translate-y-0.5 hover:border-sage-deep/60 hover:bg-white hover:shadow-(--shadow-soft)"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                        active ? "border-brand bg-brand text-white" : "border-line bg-canvas group-hover:border-sage-deep/60"
                      }`}
                    >
                      {active && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                    <span className={active ? "font-medium text-brand" : "text-brand"}>{o.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </section>
    </QuizShell>
  );
}

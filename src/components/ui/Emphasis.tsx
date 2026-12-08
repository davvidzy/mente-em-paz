import { splitEmphasis } from "../../lib/format";

/** Renderiza texto de configuração com trechos **em destaque**. */
export function Emphasis({ text, markClass = "em-mark", plainClass }: { text: string; markClass?: string; plainClass?: string }) {
  return (
    <>
      {splitEmphasis(text).map((s, i) =>
        s.em ? (
          <span key={i} className={markClass}>
            {s.text}
          </span>
        ) : (
          <span key={i} className={plainClass}>{s.text}</span>
        ),
      )}
    </>
  );
}

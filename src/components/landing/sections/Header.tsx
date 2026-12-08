import { useEffect, useState } from "react";
import { landing } from "../../../config/landing";
import { bonuses } from "../../../config/site";
import { routes } from "../../../lib/routes";
import { Logo } from "../../ui/Logo";
import { jumpTo } from "../shared";

/** Atalhos no computador (≥1024px). Só seções que existem sempre ou que a config habilita. */
const links = [
  { id: "biblioteca", label: "Áudios", show: true },
  { id: "bonus", label: "Bônus", show: bonuses.items.length > 0 },
  { id: "faq", label: "Perguntas", show: true },
].filter((l) => l.show);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled ? "border-b border-line/80 bg-canvas/90 backdrop-blur-md" : "border-b border-transparent bg-canvas"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <a href={routes.landing()} aria-label="Mente em Paz — início" className="-m-1 inline-flex min-h-11 items-center rounded-md p-1">
          <Logo height={28} decorative className="h-7 w-auto" />
        </a>
        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={jumpTo(l.id)}
                  className="nav-link inline-flex min-h-11 items-center text-[15.5px] font-medium text-sage-ink transition-colors hover:text-brand"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#planos"
          onClick={jumpTo("planos")}
          className="inline-flex min-h-11 items-center rounded-(--radius-btn) border border-brand/80 px-4 text-[15px] font-semibold text-brand transition-[background-color,color,box-shadow] duration-300 hover:bg-brand hover:text-white hover:shadow-(--shadow-soft)"
        >
          {landing.header.cta}
        </a>
      </div>
      {/* progresso de leitura: fio fino que cresce com a rolagem (só onde há suporte a CSS scroll()) */}
      <span aria-hidden className="mp-progress pointer-events-none absolute inset-x-0 -bottom-px h-[2px] bg-linear-to-r from-sage via-sage-deep to-brand" />
    </header>
  );
}

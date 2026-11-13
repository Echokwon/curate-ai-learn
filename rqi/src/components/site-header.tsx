import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@/lib/navigation";
import { Menu, X } from "lucide-react";
import { institute } from "@/lib/content";

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="rqi-brand flex min-h-11 items-center gap-3" onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: "instant" }); }}>
          <span className="grid size-9 shrink-0 place-items-center border border-seal font-serif text-lg leading-none text-seal">
            {institute.mark}
          </span>
          <span className="flex flex-col">
            <span className="rqi-brand-name font-serif text-base leading-none font-semibold">{institute.name}</span>
            <span className="mt-1 hidden text-xs text-muted sm:block">{institute.en}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="주요">
          <Link to="/" hash="about" className="text-sm font-medium text-ink hover:text-seal">
            소개
          </Link>
          <Link to="/" hash="stance" className="text-sm font-medium text-ink hover:text-seal">
            관점
          </Link>
          <Link to="/programs" search={{ aud: "all" }} className="text-sm font-medium text-ink hover:text-seal">
            사업
          </Link>
          <Link to="/" hash="method" className="text-sm font-medium text-ink hover:text-seal">
            방식
          </Link>
          <Link to="/inquiry" search={{ topic: "other" }} className="inline-flex h-11 items-center bg-seal px-4 text-sm font-medium text-seal-fg transition duration-150 ease-out hover:bg-seal-deep active:scale-[0.96]">
            문의
          </Link>
        </nav>

        <button
          type="button"
          ref={menuRef}
          className="rqi-menu-toggle grid size-11 place-items-center border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "메뉴 닫기" : "메뉴 열기"}</span>
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="absolute inset-x-0 top-full border-b border-line bg-paper md:hidden" aria-label="모바일">
          <div className="mx-auto flex w-full max-w-6xl flex-col px-5 py-2">
            <Link to="/" hash="about" className="flex min-h-11 items-center text-base" onClick={() => setOpen(false)}>
              소개
            </Link>
            <Link to="/" hash="stance" className="flex min-h-11 items-center text-base" onClick={() => setOpen(false)}>
              관점
            </Link>
            <Link
              to="/programs"
              search={{ aud: "all" }}
              className="flex min-h-11 items-center text-base"
              onClick={() => setOpen(false)}
            >
              사업
            </Link>
            <Link to="/" hash="method" className="flex min-h-11 items-center text-base" onClick={() => setOpen(false)}>
              방식
            </Link>
            <Link
              to="/inquiry"
              search={{ topic: "other" }}
              className="my-2 inline-flex h-12 items-center justify-center bg-seal text-sm font-medium text-seal-fg"
              onClick={() => setOpen(false)}
            >
              문의하기
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

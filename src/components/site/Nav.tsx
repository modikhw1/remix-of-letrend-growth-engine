import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import logo from "@/assets/letrend-logo.svg";

const Nav = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Stäng allt vid sidbyte.
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const enter = (i: number) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 140);
  };

  const groupActive = (i: number) => site.nav.groups[i].items.some((it) => it.to === pathname);

  return (
    <header ref={navRef} className="sticky top-0 z-50">
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Hoppa till innehållet
      </a>
      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-300",
          "bg-background/85 backdrop-blur-xl",
          scrolled || mobile || open !== null ? "border-b border-border" : "border-b border-transparent",
        )}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center" aria-label="LeTrend, till startsidan">
            <img src={logo} alt="LeTrend" width={44} height={44} className="h-10 w-10" />
            <span className="ml-1 font-display text-xl font-semibold tracking-[-0.03em]">LeTrend</span>
          </Link>

          {/* Skrivbord */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Huvudmeny">
            {site.nav.groups.map((group, i) => (
              <div key={group.label} onMouseEnter={() => enter(i)} onMouseLeave={leave} className="relative">
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`nav-panel-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    open === i || groupActive(i) ? "text-ink" : "text-ink-2 hover:text-ink",
                    open === i && "bg-ink/[0.05]",
                  )}
                >
                  {group.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open === i && "rotate-180")} aria-hidden />
                </button>
                <div
                  id={`nav-panel-${i}`}
                  className={cn(
                    "absolute left-1/2 top-full w-[min(92vw,620px)] -translate-x-1/2 pt-3 transition-all duration-200",
                    open === i ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                  )}
                >
                  <div className="grid grid-cols-2 gap-1 rounded-3xl border border-border bg-paper p-2 shadow-lift">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        tabIndex={open === i ? 0 : -1}
                        className={cn(
                          "rounded-2xl px-4 py-3 transition-colors hover:bg-ink/[0.045]",
                          item.to === pathname && "bg-ink/[0.045]",
                        )}
                      >
                        <span className="block text-sm font-semibold text-ink">{item.label}</span>
                        <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-3">{item.blurb}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {site.nav.links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  pathname === link.to ? "text-ink" : "text-ink-2 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to={site.cta.primary.to}
              className="hidden h-10 items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-espresso-2 sm:inline-flex"
            >
              {site.cta.primary.label}
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-paper lg:hidden"
              aria-expanded={mobile}
              aria-controls="mobilmeny"
              aria-label={mobile ? "Stäng menyn" : "Öppna menyn"}
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobil */}
      <div
        id="mobilmeny"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-background transition-opacity duration-200 lg:hidden",
          mobile ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="wrap pb-24 pt-4">
          {site.nav.groups.map((group, i) => (
            <div key={group.label} className="border-b border-border">
              <button
                type="button"
                aria-expanded={mobileGroup === i}
                onClick={() => setMobileGroup(mobileGroup === i ? null : i)}
                className="flex w-full items-center justify-between py-4 text-left font-display text-2xl font-semibold tracking-[-0.02em]"
              >
                {group.label}
                <ChevronDown className={cn("h-5 w-5 transition-transform", mobileGroup === i && "rotate-180")} aria-hidden />
              </button>
              <div className={cn("grid gap-1 overflow-hidden transition-all", mobileGroup === i ? "pb-4" : "hidden")}>
                {group.items.map((item) => (
                  <Link key={item.to} to={item.to} className="rounded-xl px-3 py-2.5 active:bg-ink/5">
                    <span className="block text-base font-medium">{item.label}</span>
                    <span className="block text-sm text-ink-3">{item.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {site.nav.links.map((link) => (
            <Link key={link.to} to={link.to} className="block border-b border-border py-4 font-display text-2xl font-semibold tracking-[-0.02em]">
              {link.label}
            </Link>
          ))}
          <Link
            to={site.cta.primary.to}
            className="mt-8 flex items-center justify-center rounded-full bg-ink py-4 text-base font-medium text-paper"
          >
            {site.cta.primary.label}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Nav;

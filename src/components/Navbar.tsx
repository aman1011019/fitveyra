import { type MouseEvent, useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "features", label: "Features" },
  { id: "demo", label: "Demo" },
  { id: "feedback", label: "Feedback" },
] as const;

const TRACKED_SECTIONS = ["home", "experience", "features", "demo", "download", "feedback"] as const;

export function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Deterministic, smooth scroll-spy that works accurately even for tall sections
  useEffect(() => {
    let raf = 0;

    const updateOnScroll = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 20);

      // If near the very bottom of the document, highlight Feedback
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        setActive("feedback");
        return;
      }

      const probe = 148;
      let current: string = "home";
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) {
          current = id;
        }
      }
      setActive(current === "download" ? "demo" : current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const scrollToSection = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setMenuOpen(false);

      if (id !== "download") {
        setActive(id);
      }

      const performScroll = () => {
        if (id === "home") {
          window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth",
          });
          window.history.replaceState(null, "", "#home");
          return;
        }

        const target = document.getElementById(id);
        if (!target) return;

        // Section padding (pt-20 sm:pt-24) provides clean spacing below the 64px fixed navbar
        const navOffset = 16;
        const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);
        window.scrollTo({
          top: targetTop,
          behavior: reduceMotion ? "auto" : "smooth",
        });
        window.history.replaceState(null, "", `#${id}`);
      };

      // Defer one frame if mobile menu was open so layout settles before measuring
      window.requestAnimationFrame(performScroll);
    },
    [reduceMotion],
  );

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "fv-glass border-x-0 border-t-0 shadow-[0_8px_32px_rgba(0,0,0,0.14)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
          className="group flex items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
        >
          <span className="fv-logo-tile flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1">
            <img
              src="/assets/brand/fitveyra-icon.png"
              alt="FitVeyra logo mark"
              width={32}
              height={32}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="fv-body font-bold tracking-tight text-[var(--fv-text)]">
            Fit<span className="text-[#FF5911]">V</span>eyra
          </span>
        </a>

        {/* Desktop navigation with animated underline */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--fv-text)]"
                    : "text-[var(--fv-muted)] hover:text-[var(--fv-text)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-[#FF5911]"
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] text-[var(--fv-text)] transition-all duration-200 hover:scale-105 hover:border-[#FF5911]/50"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#download"
            onClick={(e) => scrollToSection(e, "download")}
            className="hidden h-10 items-center gap-2 rounded-full bg-[#FF5911] px-4 text-[13px] font-semibold tracking-wide text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#E64C09] active:scale-[0.98] sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            Download App
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] text-[var(--fv-text)] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Opaque Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mx-4 mb-4 rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-surface)] p-4 shadow-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-[16px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#FF5911]/15 text-[#FF5911]"
                        : "text-[var(--fv-text)] hover:bg-[var(--fv-surface-alt)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#FF5911]" />}
                  </a>
                );
              })}
              <a
                href="#download"
                onClick={(e) => scrollToSection(e, "download")}
                className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF5911] px-6 text-[16px] font-semibold text-white transition-colors hover:bg-[#E64C09]"
              >
                <Download className="h-4 w-4" />
                Download App
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "features", label: "Features" },
  { id: "demo", label: "Demo" },
  { id: "feedback", label: "Feedback" },
] as const;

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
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
          onClick={closeMenu}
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
                aria-current={isActive ? "true" : undefined}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors ${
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
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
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
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] text-[var(--fv-text)] transition-all hover:scale-105 hover:border-[#FF5911]/50"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#download"
            className="hidden h-10 items-center gap-2 rounded-full bg-[#FF5911] px-4 text-[13px] font-semibold tracking-wide text-white transition-all hover:scale-[1.03] hover:bg-[#E64C09] active:scale-[0.98] sm:inline-flex"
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
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-4 mb-4 rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-surface)] p-4 shadow-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMenu}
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
                onClick={closeMenu}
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

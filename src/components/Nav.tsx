"use client";

import { Download, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, person } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const logoClicks = useRef({ count: 0, last: 0 });

  // Hidden shortcut: four quick clicks on the logo open the admin page.
  const onLogoClick = () => {
    const now = Date.now();
    const c = logoClicks.current;
    c.count = now - c.last < 600 ? c.count + 1 : 1;
    c.last = now;
    if (c.count >= 4) {
      c.count = 0;
      router.push("/admin");
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section currently in the middle band of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of navLinks) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-border bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a href="#top" onClick={onLogoClick} className="font-mono text-sm font-semibold tracking-tight text-fg">
          <span className="text-accent">▍</span>omotola<span className="text-subtle">.data</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active === l.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === l.id && <span className="mr-1 text-accent">●</span>}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted lg:inline-flex">
            <span className="status-dot size-1.5 rounded-full" />
            open to work
          </span>
          <ThemeToggle />
          <a
            href={person.cv}
            download
            className="hidden h-9 items-center gap-2 rounded-md bg-accent px-3.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <Download className="size-4" aria-hidden />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-fg md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] border-t border-border bg-bg md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-6">
            {navLinks.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-border py-4 text-2xl font-medium text-fg"
                >
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5">
            <a
              href={person.cv}
              download
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center gap-2 rounded-md bg-accent font-medium text-accent-fg"
            >
              <Download className="size-4" aria-hidden />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { useEffect, useId, useState } from "react";
import { contacts } from "@/lib/contacts";

const nav = [
  { href: "#projects", label: "Работы" },
  { href: "#services", label: "Услуги" },
  { href: "#process", label: "Как работаю" },
  { href: "#about", label: "Обо мне" },
  { href: "#contacts", label: "Контакты" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-line/70 bg-ink/85 text-ink-text backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="РЕШЕНО — наверх">
          <LogoMark />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-[0.04em]">РЕШЕНО</span>
            <span className="mt-0.5 text-[11px] font-semibold text-ink-soft">Денис</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink-muted transition-colors hover:text-ink-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex">
            <a href="#contacts" className="btn-accent px-4 py-2.5 text-sm">
              Обсудить задачу
            </a>
          </span>
          <a
            href={contacts.telegram}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-ink-line bg-ink-card text-ink-text transition-colors hover:border-accent md:inline-flex"
            aria-label="Написать в Telegram"
          >
            <PlaneIcon />
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-line bg-ink-card text-ink-text lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={menuId}
          className="border-t border-ink-line bg-ink/95 px-5 py-4 backdrop-blur-md lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
        >
          <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-base font-semibold hover:bg-ink-card"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contacts"
              className="btn-accent mt-3"
              onClick={() => setOpen(false)}
            >
              Обсудить задачу
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <rect width="28" height="28" rx="8" fill="#8b7bff" />
      <path d="M8 19V9h4.1c2.3 0 3.7 1.2 3.7 3.1 0 1.3-.7 2.3-1.9 2.7L17 19h-2.8l-2.8-3.1H10.5V19H8zm2.5-5.3h1.4c1 0 1.6-.5 1.6-1.2s-.6-1.2-1.6-1.2h-1.4v2.4z" fill="#0b0b10" />
      <path d="M18.5 10.5l4 4-4 4" stroke="#0b0b10" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function PlaneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3.5 11.2 20 3.8c.7-.3 1.4.4 1.1 1.1L13.8 20.5c-.3.7-1.3.6-1.5-.2l-1.5-5.4-5.4-1.5c-.8-.2-.9-1.2-.2-1.5z" />
    </svg>
  );
}

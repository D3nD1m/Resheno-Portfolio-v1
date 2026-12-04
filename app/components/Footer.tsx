import { contacts, projectLinks } from "@/lib/contacts";

export default function Footer() {
  return (
    <footer className="bg-ink text-ink-text">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <p className="text-lg font-extrabold tracking-[0.04em]">РЕШЕНО</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
            Денис: сайты, Telegram- и Discord-боты, ИИ-ассистенты и автоматизация.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">Работы</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li>
              <a href={projectLinks.luna} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
                Luna Beauty Studio
              </a>
            </li>
            <li>
              <a href={projectLinks.northCut} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
                North Cut
              </a>
            </li>
            <li>
              <a href={projectLinks.dashboard} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
                Дашборд обращений
              </a>
            </li>
            <li>
              <a href={projectLinks.arinaTwitch} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft">
                Арина — ИИ-соведущая
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-accent-soft">
                Все работы
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">Навигация</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li><a href="#services" className="hover:text-accent-soft">Услуги</a></li>
            <li><a href="#process" className="hover:text-accent-soft">Как работаю</a></li>
            <li><a href="#about" className="hover:text-accent-soft">Обо мне</a></li>
            <li><a href="#contacts" className="hover:text-accent-soft">Контакты</a></li>
          </ul>
          <a href={contacts.telegram} className="btn-accent mt-5 px-4 py-2.5 text-sm">
            Обсудить задачу
          </a>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} РЕШЕНО</p>
          <p>Лендинги и дашборд — переработанные версии реальных заказов, названия и данные изменены.</p>
        </div>
      </div>
    </footer>
  );
}

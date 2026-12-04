import { contacts, projectLinks } from "@/lib/contacts";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <p className="text-lg font-extrabold tracking-[0.04em]">РЕШЕНО</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Денис: сайты, Telegram- и Discord-боты, ИИ-ассистенты и автоматизация.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wide text-muted uppercase">Работы</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li>
              <a href={projectLinks.luna} target="_blank" rel="noopener noreferrer" className="hover:text-teal">
                Luna Beauty Studio
              </a>
            </li>
            <li>
              <a href={projectLinks.northCut} target="_blank" rel="noopener noreferrer" className="hover:text-teal">
                North Cut
              </a>
            </li>
            <li>
              <a href={projectLinks.dashboard} target="_blank" rel="noopener noreferrer" className="hover:text-teal">
                Дашборд обращений
              </a>
            </li>
            <li>
              <a href={projectLinks.arinaTwitch} target="_blank" rel="noopener noreferrer" className="hover:text-teal">
                Арина — ИИ-соведущая
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-teal">
                Все работы
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wide text-muted uppercase">Навигация</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li><a href="#services" className="hover:text-teal">Услуги</a></li>
            <li><a href="#process" className="hover:text-teal">Как работаю</a></li>
            <li><a href="#about" className="hover:text-teal">Обо мне</a></li>
            <li><a href="#contacts" className="hover:text-teal">Контакты</a></li>
          </ul>
          <a href={contacts.telegram} className="btn-primary mt-5 inline-flex px-4 py-2.5 text-sm">
            Обсудить задачу
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} РЕШЕНО</p>
          <p>Лендинги и дашборд — переработанные версии реальных заказов, названия и данные изменены.</p>
        </div>
      </div>
    </footer>
  );
}

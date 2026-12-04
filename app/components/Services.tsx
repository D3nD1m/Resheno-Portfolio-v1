import { contacts } from "@/lib/contacts";

type ServiceIcon =
  | "site"
  | "shop"
  | "booking"
  | "bot"
  | "ai"
  | "crm"
  | "auto"
  | "mvp"
  | "community"
  | "deal"
  | "edit"
  | "shield"
  | "support";

const services: {
  title: string;
  scope: string;
  term: string;
  price: string;
  icon: ServiceIcon;
}[] = [
  {
    title: "Сайт",
    scope: "Лендинг, формы, квиз, адаптив под телефон",
    term: "2–4 дн",
    price: "от 7 000 ₽",
    icon: "site",
  },
  {
    title: "Бот",
    scope: "Telegram, Discord, Mini App",
    term: "1–3 дн",
    price: "от 5 000 ₽",
    icon: "bot",
  },
  {
    title: "Бот с записью",
    scope: "Слоты, напоминания, админка",
    term: "2–4 дн",
    price: "от 12 000 ₽",
    icon: "booking",
  },
  {
    title: "ИИ-ассистент",
    scope: "Отвечает живым языком по вашим данным",
    term: "3–5 дн",
    price: "от 15 000 ₽",
    icon: "ai",
  },
  {
    title: "Автоматизация",
    scope: "Парсеры, связки систем, интеграции",
    term: "1–3 дн",
    price: "от 3 000 ₽",
    icon: "auto",
  },
  {
    title: "CRM и дашборды",
    scope: "Воронка, роли, отчёты",
    term: "4–7 дн",
    price: "от 20 000 ₽",
    icon: "crm",
  },
  {
    title: "Сообщества и стримы",
    scope: "Discord-боты, ИИ-соведущая, сцены для OBS",
    term: "1–5 дн",
    price: "от 5 000 ₽",
    icon: "community",
  },
];

const terms: { title: string; text: string; icon: ServiceIcon; price?: string }[] = [
  {
    title: "Индивидуальные условия",
    text: "Оплату и этапы обсуждаем под вашу задачу.",
    icon: "deal",
  },
  { title: "Правки включены", text: "Входят в цену, без доплат.", icon: "edit" },
  {
    title: "2 недели гарантии",
    text: "Если что-то не работает, как договорились, чиню бесплатно.",
    icon: "shield",
  },
  {
    title: "Поддержка",
    text: "После запуска: доработки и помощь, когда проект растёт.",
    icon: "support",
    price: "от 1 500 ₽/мес",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-bg-soft/60 py-16 md:py-24">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Услуги</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Форматы под задачу - без лишнего
          </h2>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title} className="glass card-lift flex flex-col rounded-3xl p-5 md:p-6">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-soft text-teal"
                  aria-hidden
                >
                  <ServiceIconMark type={service.icon} />
                </span>
                <h3 className="pt-1.5 text-lg font-extrabold tracking-tight">{service.title}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.scope}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-line bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-navy/75">
                  {service.term}
                </span>
                <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-bold text-teal">
                  {service.price}
                </span>
              </div>
            </li>
          ))}
          <li className="flex flex-col rounded-3xl bg-teal p-5 text-white md:p-6">
            <h3 className="pt-1.5 text-lg font-extrabold tracking-tight">Своя задача?</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">
              Магазин, MVP, документы, HR или что-то нестандартное. Опишите - назову цену и срок в
              тот же день.
            </p>
            <a
              href={contacts.telegram}
              className="mt-5 inline-flex w-fit items-center rounded-full bg-white px-4 py-2 text-sm font-bold text-teal transition hover:bg-mint-soft"
            >
              Написать в Telegram ↗
            </a>
          </li>
        </ul>

        <p className="mt-6 text-sm leading-relaxed text-muted">
          «От» - нижняя граница: точная цена зависит от задачи, и я называю её до начала работы.
        </p>

        <h3 className="mt-14 text-xl font-extrabold tracking-tight md:text-2xl">Условия работы</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {terms.map((term) => (
            <li key={term.title} className="glass card-lift flex flex-col rounded-3xl p-5 md:p-6">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint-soft text-teal"
                aria-hidden
              >
                <ServiceIconMark type={term.icon} />
              </span>
              <h4 className="mt-4 text-base font-extrabold tracking-tight">{term.title}</h4>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{term.text}</p>
              {term.price ? (
                <span className="mt-4 w-fit rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-bold text-teal">
                  {term.price}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceIconMark({ type }: { type: ServiceIcon }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "site":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 9h18M8 18h8" />
        </svg>
      );
    case "shop":
      return (
        <svg {...common}>
          <path d="M4 8h16l-1.2 10.2A2 2 0 0 1 16.8 20H7.2a2 2 0 0 1-2-1.8L4 8z" />
          <path d="M8 8V6.5A4 4 0 0 1 16 6.5V8" />
        </svg>
      );
    case "booking":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4M8 14h3M13 14h3M8 17h3" />
        </svg>
      );
    case "bot":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="14" height="12" rx="3" />
          <path d="M12 4v3M9 12h.01M15 12h.01M9 15h6" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    case "crm":
      return (
        <svg {...common}>
          <path d="M8 20V10M12 20V6M16 20v-7" />
          <path d="M5 20h14" />
        </svg>
      );
    case "auto":
      return (
        <svg {...common}>
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="M8.4 11.2 15.5 8M8.4 12.8 15.5 16" />
        </svg>
      );
    case "community":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M10 9v4l3.5-2L10 9zM8 21h8M12 17v4" />
        </svg>
      );
    case "deal":
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
          <circle cx="9" cy="6" r="2" fill="currentColor" />
          <circle cx="15" cy="12" r="2" fill="currentColor" />
          <circle cx="7" cy="18" r="2" fill="currentColor" />
        </svg>
      );
    case "edit":
      return (
        <svg {...common}>
          <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z" />
          <path d="M13.5 6.5l4 4" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M20 11a8 8 0 0 0-14.5-4.6M4 13a8 8 0 0 0 14.5 4.6" />
          <path d="M5 3v4h4M19 21v-4h-4" />
        </svg>
      );
    case "mvp":
      return (
        <svg {...common}>
          <path d="M5 19V8l7-4 7 4v11" />
          <path d="M9 19v-6h6v6" />
        </svg>
      );
  }
}

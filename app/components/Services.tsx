type ServiceIcon =
  | "site"
  | "shop"
  | "booking"
  | "bot"
  | "ai"
  | "crm"
  | "auto"
  | "mvp"
  | "community";

const services: {
  title: string;
  scope: string;
  term: string;
  price: string;
  icon: ServiceIcon;
}[] = [
  {
    title: "Сайт",
    scope: "Лендинг, формы, квиз, SEO",
    term: "2–14 дн",
    price: "от 25 000 ₽",
    icon: "site",
  },
  {
    title: "Магазин",
    scope: "Каталог, оплата, заказы",
    term: "10–21 дн",
    price: "от 120 000 ₽",
    icon: "shop",
  },
  {
    title: "Запись",
    scope: "Слоты, календарь, напоминания",
    term: "5–12 дн",
    price: "от 55 000 ₽",
    icon: "booking",
  },
  {
    title: "Бот",
    scope: "Telegram, Mini App, виджет",
    term: "4–16 дн",
    price: "от 35 000 ₽",
    icon: "bot",
  },
  {
    title: "AI-ассистент",
    scope: "Ответы по вашим данным",
    term: "7–14 дн",
    price: "от 50 000 ₽",
    icon: "ai",
  },
  {
    title: "CRM и кабинеты",
    scope: "Воронка, роли, отчёты",
    term: "7–16 дн",
    price: "от 70 000 ₽",
    icon: "crm",
  },
  {
    title: "Автоматизация",
    scope: "Связки систем, дашборд",
    term: "3–12 дн",
    price: "от 25 000 ₽",
    icon: "auto",
  },
  {
    title: "MVP",
    scope: "Один сценарий до запуска",
    term: "10–21 дн",
    price: "от 150 000 ₽",
    icon: "mvp",
  },
  {
    title: "Сообщества и стримы",
    scope: "Discord-боты, ИИ-соведущая, сцены для OBS",
    term: "3–14 дн",
    price: "цена по задаче",
    icon: "community",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden py-16 md:py-20">
      <div className="bg-blobs" aria-hidden>
        <span className="top-10 left-[-40px] h-56 w-56 bg-mint" />
        <span className="right-[-30px] bottom-20 h-64 w-64 bg-ice" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Услуги</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Форматы под задачу — без лишнего
          </h2>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.title} className="glass card-lift flex flex-col rounded-3xl p-5 md:p-6">
              <div className="flex items-start gap-3">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-mint/70 bg-mint-soft/60 text-navy"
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
                <span className="rounded-full border border-mint/80 bg-mint-soft/50 px-2.5 py-1 text-[11px] font-bold text-navy">
                  {service.price}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
          Это основные форматы. Узкие задачи — парсеры, HR, лояльность, документы, сети и франшизы —
          по запросу. Напишите, что нужно сделать.
        </p>

        <div className="mt-5 rounded-2xl border border-mint/70 bg-mint-soft/40 px-5 py-4 text-sm font-semibold text-navy md:px-6">
          После запуска: правки и развитие{" "}
          <span className="font-extrabold">от 25 000 ₽/мес</span>
        </div>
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
    case "mvp":
      return (
        <svg {...common}>
          <path d="M5 19V8l7-4 7 4v11" />
          <path d="M9 19v-6h6v6" />
        </svg>
      );
  }
}

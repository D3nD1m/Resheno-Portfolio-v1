type ReasonIcon = "chat" | "bulb" | "eye" | "wrench";

const reasons: { title: string; text: string; icon: ReasonIcon }[] = [
  {
    title: "Напрямую с разработчиком",
    text: "Задачу обсуждаете с тем, кто пишет код. Без менеджеров и пересказов.",
    icon: "chat",
  },
  {
    title: "Понятно и без лишнего",
    text: "Объясняю без терминов и не добавляю функций, которые вам не нужны.",
    icon: "bulb",
  },
  {
    title: "Видно, как идёт работа",
    text: "Показываю промежуточный результат, а не только финал.",
    icon: "eye",
  },
  {
    title: "Не пропадаю после запуска",
    text: "Поддержка и доработки, когда проект растёт.",
    icon: "wrench",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-bg-soft/60 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Обо мне</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Привет, я Денис
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Делаю сайты, ботов и ИИ-ассистентов - сам, от идеи до запуска. Без менеджеров и
            испорченного телефона: вы обсуждаете задачу с тем, кто её делает.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Своими инструментами пользуюсь сам: Telegram-секретарь каждый день находит мне заказы,
            а ИИ-соведущая Арина ведёт со мной стримы на Twitch. Поэтому знаю, как они ведут себя
            не на демо, а в живой работе.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {reasons.map((item) => (
            <li key={item.title} className="glass card-lift rounded-3xl p-5 md:p-6">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint-soft text-teal"
                aria-hidden
              >
                <ReasonIconMark type={item.icon} />
              </span>
              <h3 className="mt-4 text-base font-extrabold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReasonIconMark({ type }: { type: ReasonIcon }) {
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
    case "chat":
      return (
        <svg {...common}>
          <path d="M4 5h16v11H9l-5 4z" />
          <path d="M8 10h8M8 13h5" />
        </svg>
      );
    case "bulb":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z" />
        </svg>
      );
    case "eye":
      return (
        <svg {...common}>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.3-6.3" />
          <path d="M14.7 6.3 9 12l-3-3 5.7-5.7a4 4 0 0 0 3 3z" />
        </svg>
      );
  }
}

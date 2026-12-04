import Image from "next/image";
import { projectLinks } from "@/lib/contacts";

type Case = {
  id: string;
  /** якорь для ссылок из первого экрана и подвала */
  anchor?: string;
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  imageFit?: string;
  /** Чем этот проект полезен бизнесу */
  bridge?: string;
  badge?: string;
  status?: string;
  note?: string;
  href?: string;
  linkLabel?: string;
  /** размер ячейки в сетке */
  size: "hero" | "wide" | "small";
  details?: { src: string; alt: string }[];
};

const cases: Case[] = [
  {
    id: "arina",
    anchor: "ai",
    size: "hero",
    label: "ИИ-ассистент",
    title: "Арина — ИИ-соведущая",
    text: "Моя соведущая на Twitch: VTuber-аватар с голосом, отвечает зрителям, держит чат, пока меня нет, и ведёт тематические вечера. Характер настраивается — от вежливой ведущей до дерзкой, как здесь.",
    image: "/images/projects/arina-main.webp",
    imageAlt: "Сцена стрима: Арина ведёт чат, пока стример отошёл",
    details: [
      { src: "/images/projects/arina-scene-chat.webp", alt: "Арина ведёт тематический вечер в чате стрима" },
      { src: "/images/projects/arina-chat.png", alt: "Ответы Арины в чате Twitch" },
    ],
    status: "Работает на стримах · развивается",
    bridge: "Для бизнеса: тот же ИИ-движок отвечает вашим клиентам живым языком и только по вашим данным.",
    href: projectLinks.arinaTwitch,
    linkLabel: "Канал, где она работает",
  },
  {
    id: "discord",
    anchor: "bots",
    size: "wide",
    label: "Бот · Discord",
    title: "Регистрация на пати",
    text: "Игрок регистрируется по ссылке без аккаунта и прикладывает скрин. Модераторы одной кнопкой добавляют игроков, ловят скамеров и отмечают посещаемость — список обновляется сам.",
    image: "/images/projects/discord-main.png",
    imageAlt: "Карточка пати с кнопками управления в Discord",
    imageFit: "object-cover object-left-top",
    badge: "Реальный заказ",
    bridge: "Для бизнеса: та же связка «заявка → проверка → список» — для записи клиентов и мероприятий.",
  },
  {
    id: "assistant",
    size: "small",
    label: "Telegram-бот",
    title: "Секретарь фрилансера",
    text: "Читает десятки чатов, оценивает заявки и приносит только подходящие — с готовым откликом.",
    image: "/images/projects/assistant-main.png",
    imageAlt: "Лента заявок с оценкой и готовыми откликами в Telegram",
    imageFit: "object-cover object-top",
    badge: "Работает каждый день",
  },
  {
    id: "dashboard",
    size: "small",
    label: "Автоматизация",
    title: "Система обработки обращений",
    text: "Единый экран: обращения, клиенты, диалоги и статусы автоматизаций.",
    image: "/images/projects/dashboard-desktop.png",
    imageAlt: "Дашборд обработки обращений",
    imageFit: "object-cover object-left-top",
    note: "Переработанная версия реального проекта, данные изменены.",
    href: projectLinks.dashboard,
    linkLabel: "Открыть",
  },
  {
    id: "luna",
    anchor: "sites",
    size: "wide",
    label: "Сайт · бьюти-студия",
    title: "Luna Beauty Studio",
    text: "Светлый лендинг, который знакомит с услугами и мягко ведёт к записи — в пару касаний с телефона.",
    image: "/images/projects/luna-desktop.png",
    imageAlt: "Первый экран Luna Beauty Studio",
    imageFit: "object-cover object-top",
    href: projectLinks.luna,
    linkLabel: "Открыть сайт",
  },
  {
    id: "north",
    size: "wide",
    label: "Сайт · барбершоп",
    title: "North Cut",
    text: "Сдержанный сайт с чёткой подачей услуг, цен и характера студии.",
    image: "/images/projects/northcut-desktop.png",
    imageAlt: "Первый экран North Cut",
    imageFit: "object-cover object-top",
    href: projectLinks.northCut,
    linkLabel: "Открыть сайт",
  },
];

const cell: Record<Case["size"], string> = {
  hero: "sm:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2",
  small: "",
};

function Meta({ item, big }: { item: Case; big?: boolean }) {
  return (
    <div className={`flex flex-1 flex-col gap-2.5 ${big ? "p-6 md:p-7" : "p-5"}`}>
      {item.status ? (
        <p className="flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
          {item.status}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-[11px] font-bold tracking-[0.12em] text-teal uppercase">{item.label}</p>
        {item.badge ? (
          <span className="rounded-full bg-mint-soft px-2.5 py-0.5 text-[11px] font-bold text-teal">
            {item.badge}
          </span>
        ) : null}
      </div>
      <h4 className={`font-extrabold tracking-tight ${big ? "text-2xl md:text-[1.75rem]" : "text-lg"}`}>
        {item.title}
      </h4>
      <p className="text-sm leading-relaxed text-muted">{item.text}</p>
      {item.bridge ? (
        <p className="border-l-2 border-teal/50 pl-3 text-[13px] leading-relaxed text-navy/80">
          {item.bridge}
        </p>
      ) : null}
      {item.note ? <p className="text-xs leading-relaxed text-muted/90">{item.note}</p> : null}
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-fit pt-2 text-sm font-bold text-teal hover:underline"
        >
          {item.linkLabel ?? "Открыть"} ↗
        </a>
      ) : null}
    </div>
  );
}

function CaseCard({ item }: { item: Case }) {
  const horizontal = item.size === "wide";
  return (
    <article
      id={item.anchor}
      className={`glass-strong card-lift flex scroll-mt-24 flex-col overflow-hidden rounded-3xl ${
        horizontal ? "md:flex-row" : ""
      } ${cell[item.size]}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden bg-bg-soft ${
          item.size === "hero"
            ? "h-[260px] sm:h-[340px]"
            : horizontal
              ? "h-[220px] md:h-auto md:min-h-[260px] md:w-[46%]"
              : "h-[170px]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes={item.size === "small" ? "(max-width: 1024px) 50vw, 25vw" : "(max-width: 1024px) 100vw, 50vw"}
          className={item.imageFit ?? "object-cover"}
        />
      </div>
      {item.details?.length ? (
        <ul className="grid grid-cols-2 gap-2 px-6 pt-4 md:px-7">
          {item.details.map((shot) => (
            <li key={shot.src} className="relative h-24 overflow-hidden rounded-xl border border-mint bg-bg-soft">
              <Image src={shot.src} alt={shot.alt} fill sizes="25vw" className="object-cover object-top" />
            </li>
          ))}
        </ul>
      ) : null}
      <Meta item={item} big={item.size === "hero"} />
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Работы</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Что я уже сделал</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Всё ниже — реальные проекты. Лендинги и дашборд — переработанные версии прошлых заказов,
            названия и данные изменены. Боты и Арина работают прямо сейчас.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

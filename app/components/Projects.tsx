import Image from "next/image";
import { projectLinks } from "@/lib/contacts";

type Shot = { src: string; alt: string };

type Case = {
  id: string;
  type: string;
  title: string;
  text: string;
  main: string;
  mainAlt: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  note?: string;
  status?: string;
  badge?: string;
  /** "screen" — скриншот целиком на мятной подложке, для ботов и стримов */
  layout?: "site" | "screen";
  details?: Shot[];
  group: "business" | "community";
  /** Мостик: чем этот проект полезен бизнесу */
  bridge?: string;
};

const cases: Case[] = [
  {
    id: "luna",
    group: "business",
    type: "Лендинг для бьюти-студии",
    title: "Luna Beauty Studio",
    text: "Светлый эмоциональный лендинг, который знакомит с услугами студии и мягко ведёт посетителя к записи.",
    href: projectLinks.luna,
    main: "/images/projects/luna-desktop.png",
    mainAlt: "Первый экран Luna Beauty Studio",
    tags: ["Первый экран", "Услуги", "Галерея", "Запись", "Mobile"],
  },
  {
    id: "north",
    group: "business",
    type: "Лендинг студии мужской стрижки",
    title: "North Cut",
    text: "Сдержанный сайт с чёткой подачей услуг, цен и характера студии.",
    href: projectLinks.northCut,
    main: "/images/projects/northcut-desktop.png",
    mainAlt: "Первый экран North Cut",
    tags: ["Hero", "Прайс", "Стиль", "Запись", "Mobile"],
  },
  {
    id: "dashboard",
    group: "business",
    type: "Интерфейс автоматизации для локального бизнеса",
    title: "Система обработки обращений",
    text: "Единый интерфейс, в котором бизнес видит обращения, активные сценарии и текущую работу с клиентами.",
    href: projectLinks.dashboard,
    main: "/images/projects/dashboard-desktop.png",
    mainAlt: "Дашборд обработки обращений",
    tags: ["Обращения", "Клиенты", "Диалоги", "Статусы", "Автоматизации"],
    note: "Показатели на демонстрационном экране — пример интерфейса, не коммерческий результат студии.",
  },
  {
    id: "assistant",
    group: "business",
    layout: "screen",
    type: "Telegram-бот-ассистент",
    title: "Секретарь фрилансера",
    text: "Сам находит заявки в десятках чатов, оценивает, подходят ли они, и пишет готовый отклик. Воронка ведётся кнопками, а заодно бот держит распорядок дня, доходы и расходы.",
    main: "/images/projects/assistant-main.png",
    mainAlt: "Лента заявок с оценкой и готовыми откликами в Telegram",
    tags: ["Telegram", "ИИ-разбор", "Воронка", "Распорядок", "Учёт денег"],
    badge: "Работает каждый день",
  },
  {
    id: "discord",
    group: "community",
    layout: "screen",
    type: "Discord-бот для игрового сообщества",
    title: "Регистрация на пати",
    text: "Игрок регистрируется по ссылке без аккаунта и прикладывает скрин. Модераторы одной кнопкой добавляют и удаляют игроков, проверяют скамеров и отмечают посещаемость — список в Discord обновляется сам.",
    main: "/images/projects/discord-main.png",
    mainAlt: "Карточка пати с кнопками управления в Discord",
    details: [
      { src: "/images/projects/discord-web.png", alt: "Страница регистрации на пати" },
      { src: "/images/projects/discord-remove.png", alt: "Удаление игрока из списка" },
      { src: "/images/projects/discord-add.png", alt: "Окно добавления игроков" },
    ],
    tags: ["Discord", "Веб-форма", "Модерация", "Антискам", "Посещаемость"],
    badge: "Реальный заказ",
    bridge:
      "Для бизнеса: та же связка «заявка → проверка → список» подходит для записи клиентов, мероприятий и мастер-классов.",
  },
  {
    id: "arina",
    group: "community",
    layout: "screen",
    type: "ИИ-соведущая для стримов",
    title: "Арина",
    text: "VTuber-аватар с голосом: отвечает зрителям, держит чат, пока стримера нет, и ведёт тематические вечера. Характер настраивается — от вежливой ведущей до дерзкой соведущей, как здесь.",
    main: "/images/projects/arina-main.webp",
    mainAlt: "Сцена стрима: Арина ведёт чат, пока стример отошёл",
    details: [
      { src: "/images/projects/arina-2017.webp", alt: "Тематическая сцена «Вечер воспоминаний»" },
      { src: "/images/projects/arina-chat.png", alt: "Ответы Арины в чате Twitch" },
    ],
    tags: ["Twitch", "Голос", "Аватар", "OBS", "Сцены"],
    status: "Работает на стримах · развивается",
    bridge:
      "Для бизнеса: тот же ИИ-движок отвечает вашим клиентам живым языком и только по вашим данным.",
    href: projectLinks.arinaTwitch,
    linkLabel: "Канал, где она работает",
  },
];

function SiteMedia({ item }: { item: Case }) {
  return (
    <div className="relative min-h-[320px] bg-navy/5 sm:min-h-[380px] lg:min-h-[520px]">
      <Image
        src={item.main}
        alt={item.mainAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 65vw"
        className="object-cover object-top"
      />
    </div>
  );
}

function ScreenMedia({ item }: { item: Case }) {
  return (
    <div className="flex flex-col gap-4 bg-mint-soft/70 p-4 sm:p-6 lg:min-h-[520px] lg:justify-center">
      <div
        className={`relative ${item.details?.length ? "h-[300px] sm:h-[400px] lg:h-[420px]" : "h-[420px] sm:h-[520px] lg:h-[560px]"}`}
      >
        <Image
          src={item.main}
          alt={item.mainAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="rounded-2xl object-contain"
        />
      </div>
      {item.details?.length ? (
        <ul
          className={`grid gap-3 ${item.details.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}
        >
          {item.details.map((shot) => (
            <li
              key={shot.src}
              className="relative h-24 overflow-hidden rounded-xl border border-white/70 bg-white/60 sm:h-32"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 1024px) 33vw, 20vw"
                className="object-cover object-top"
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function CaseCard({ item }: { item: Case }) {
  return (
    <article className="glass-strong overflow-hidden rounded-[2rem]">
      <div className="grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
        {item.layout === "screen" ? <ScreenMedia item={item} /> : <SiteMedia item={item} />}
        <div className="flex flex-col justify-center p-6 md:p-8">
          {item.status ? (
            <p className="mb-3 flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {item.status}
            </p>
          ) : null}
          <p className="text-xs font-bold tracking-wide text-teal uppercase">{item.type}</p>
          <h4 className="mt-2 text-2xl font-extrabold">{item.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-mint/70 bg-white/70 px-3 py-1 text-xs font-semibold text-navy/80"
              >
                {tag}
              </li>
            ))}
          </ul>
          {item.note ? (
            <p className="mt-4 text-xs leading-relaxed text-muted/90">{item.note}</p>
          ) : null}
          {item.bridge ? (
            <p className="mt-5 border-l-2 border-teal/60 pl-3 text-xs leading-relaxed text-navy/80">
              {item.bridge}
            </p>
          ) : null}
          {item.badge ? (
            <p className="mt-6 w-fit rounded-full border border-teal/40 px-4 py-2 text-xs font-bold text-teal">
              {item.badge}
            </p>
          ) : null}
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 w-fit"
            >
              {item.linkLabel ?? "Открыть проект"}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function CaseList({ items }: { items: Case[] }) {
  return (
    <div className="mt-8 space-y-14">
      {items.map((item) => (
        <CaseCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-bg-soft/60 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Проекты</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Сайты, боты и ИИ-помощники
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Ниже — готовые решения, которые показывают подход студии: от публичного лендинга и
            интерфейса обращений до ботов и ИИ-соведущей, которые работают каждый день.
          </p>
        </div>

        <h3 className="mt-12 text-xl font-extrabold tracking-tight md:text-2xl">Для бизнеса</h3>
        <CaseList items={cases.filter((c) => c.group === "business")} />

        <div id="community" className="mt-20 max-w-2xl scroll-mt-24">
          <h3 className="text-xl font-extrabold tracking-tight md:text-2xl">
            Для сообществ и стримеров
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Те же боты, ИИ и автоматизация работают там, где клиенты — это зрители и игроки.
            Здесь проекты для Discord, Twitch и онлайн-сообществ — и под каждым видно, как то же
            решение пригодится бизнесу.
          </p>
        </div>
        <CaseList items={cases.filter((c) => c.group === "community")} />
      </div>
    </section>
  );
}

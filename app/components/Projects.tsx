import Image from "next/image";
import { projectLinks } from "@/lib/contacts";

const cases = [
  {
    id: "luna",
    type: "Лендинг для бьюти-студии",
    title: "Luna Beauty Studio",
    text: "Светлый эмоциональный лендинг, который знакомит с услугами студии и мягко ведёт посетителя к записи.",
    href: projectLinks.luna,
    main: "/images/projects/luna-desktop.png",
    mainAlt: "Первый экран Luna Beauty Studio",
    gallery: [
      { src: "/images/projects/luna-detail-1.jpg", alt: "Визуал услуг бьюти-студии" },
      { src: "/images/projects/luna-detail-2.jpg", alt: "Пример услуги на лендинге" },
      { src: "/images/projects/luna-mobile.png", alt: "Мобильная версия Luna Beauty Studio" },
    ],
    tags: ["Первый экран", "Услуги", "Галерея", "Запись", "Mobile"],
  },
  {
    id: "north",
    type: "Лендинг студии мужской стрижки",
    title: "North Cut",
    text: "Сдержанный сайт с чёткой подачей услуг, цен и характера студии.",
    href: projectLinks.northCut,
    main: "/images/projects/northcut-desktop.png",
    mainAlt: "Первый экран North Cut",
    gallery: [
      { src: "/images/projects/north-detail-1.jpg", alt: "Процесс стрижки на сайте" },
      { src: "/images/projects/north-detail-2.jpg", alt: "Каталог услуг North Cut" },
      { src: "/images/projects/northcut-mobile.png", alt: "Мобильная версия North Cut" },
    ],
    tags: ["Hero", "Прайс", "Стиль", "Запись", "Mobile"],
  },
  {
    id: "dashboard",
    type: "Интерфейс автоматизации для локального бизнеса",
    title: "Система обработки обращений",
    text: "Единый интерфейс, в котором бизнес видит обращения, активные сценарии и текущую работу с клиентами.",
    href: projectLinks.dashboard,
    main: "/images/projects/dashboard-desktop.png",
    mainAlt: "Дашборд обработки обращений",
    gallery: [
      { src: "/images/projects/dashboard-desktop.png", alt: "Обзор обращений и статусов" },
      { src: "/images/projects/luna-detail-3.jpg", alt: "Контекст локального бизнеса" },
      { src: "/images/projects/north-detail-3.jpg", alt: "Визуальный акцент интерфейса" },
    ],
    tags: ["Обращения", "Клиенты", "Диалоги", "Статусы", "Автоматизации"],
    note: "Показатели на демонстрационном экране — пример интерфейса, не коммерческий результат студии.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-bg-soft/60 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Проекты</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Демонстрационные работы и продуктовые концепции
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Ниже — готовые решения, которые показывают подход студии: от публичного лендинга до
            интерфейса обработки обращений.
          </p>
        </div>

        <div className="mt-12 space-y-14">
          {cases.map((item) => (
            <article key={item.id} className="glass-strong overflow-hidden rounded-[2rem]">
              <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[260px] bg-navy/5 lg:min-h-[420px]">
                  <Image
                    src={item.main}
                    alt={item.mainAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <p className="text-xs font-bold tracking-wide text-teal uppercase">{item.type}</p>
                  <h3 className="mt-2 text-2xl font-extrabold">{item.title}</h3>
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
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-6 w-fit"
                  >
                    Открыть проект
                  </a>
                </div>
              </div>
              <div className="grid gap-3 border-t border-line/60 p-4 sm:grid-cols-3 md:p-5">
                {item.gallery.map((shot) => (
                  <div key={shot.src + shot.alt} className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-bg-soft">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 30vw"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

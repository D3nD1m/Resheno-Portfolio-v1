import Image from "next/image";
import { projectLinks } from "@/lib/contacts";

const cards = [
  {
    title: "Luna Beauty Studio",
    href: projectLinks.luna,
    image: "/images/projects/luna-desktop.png",
    alt: "Скриншот лендинга Luna Beauty Studio",
  },
  {
    title: "Discord-бот для пати",
    href: "#bots",
    image: "/images/projects/discord-main.png",
    alt: "Карточка пати с кнопками управления в Discord",
  },
  {
    title: "Арина — ИИ-соведущая",
    href: "#ai",
    image: "/images/projects/arina-main.webp",
    alt: "Сцена стрима с ИИ-соведущей Ариной",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-blobs" aria-hidden>
        <span className="top-[-80px] left-[-60px] h-72 w-72 bg-mint" />
        <span className="top-20 right-[-40px] h-80 w-80 bg-ice" />
        <span className="bottom-10 left-1/3 h-64 w-64 bg-mint-soft" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-10 md:px-8 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-mint/80 bg-white/70 px-4 py-1.5 text-xs font-bold tracking-wide text-navy/80">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
            Без посредников · от идеи до запуска
          </p>
          <h1 className="mt-6 text-4xl leading-[1.12] font-extrabold tracking-tight sm:text-5xl md:text-[3.25rem]">
            Сайты, боты и ИИ,
            <br />
            которые реально работают
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Я Денис и делаю всё сам: от первого экрана сайта до ИИ-соведущей на стриме. Ниже — мои
            работы: от лендингов до ботов, которые работают прямо сейчас.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#contacts" className="btn-primary">
              Обсудить задачу
            </a>
            <a href="#projects" className="btn-secondary">
              Посмотреть работы
            </a>
          </div>
        </div>

        <div className="relative mt-14 animate-fade-up delay-1">
          <div className="flow-line absolute top-[42%] right-8 left-8 hidden md:block" aria-hidden />
          <ul className="grid gap-4 md:grid-cols-3">
            {cards.map((card, i) => (
              <li key={card.title} className={`relative ${i === 1 ? "delay-1" : i === 2 ? "delay-2" : ""}`}>
                <a
                  href={card.href}
                  {...(card.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="glass card-lift group block overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-bg-soft">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      priority={i === 0}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <span className="text-sm font-bold">{card.title}</span>
                    <span className="text-teal" aria-hidden>
                      {card.href.startsWith("http") ? "↗" : "↓"}
                    </span>
                  </div>
                </a>
                <span
                  className="absolute top-[42%] left-1/2 z-10 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-teal shadow md:block"
                  aria-hidden
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

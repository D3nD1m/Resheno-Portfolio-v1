import Image from "next/image";

const shots = [
  {
    href: "#ai",
    label: "Арина — ИИ-соведущая",
    image: "/images/projects/arina-main.webp",
    alt: "Сцена стрима с ИИ-соведущей Ариной",
    box: "top-0 right-0 h-[290px] w-[88%]",
    fit: "object-cover",
  },
  {
    href: "#bots",
    label: "Discord-бот для пати",
    image: "/images/projects/discord-main.png",
    alt: "Карточка пати с кнопками управления в Discord",
    box: "bottom-0 left-0 h-[200px] w-[56%]",
    fit: "object-cover object-left-top",
  },
  {
    href: "#bots",
    label: "Telegram-секретарь",
    image: "/images/projects/assistant-main.png",
    alt: "Лента заявок с готовыми откликами в Telegram",
    box: "right-[6%] bottom-0 h-[230px] w-[30%]",
    fit: "object-cover object-top",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-text">
      <div
        className="pointer-events-none absolute -top-40 right-[-120px] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[110px]"
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-5 pt-14 pb-20 md:px-8 md:pt-20 md:pb-24">
        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-6 animate-fade-up">
          <p className="flex w-fit items-center gap-2 rounded-full border border-emerald-900/70 bg-emerald-950/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
            Без посредников · от идеи до запуска
          </p>
          <h1 className="text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Сайты, боты и ИИ, <span className="text-accent-soft">которые реально работают</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Я Денис и делаю всё сам: от первого экрана сайта до ИИ-соведущей на стриме. Ниже — мои
            работы, и боты среди них работают прямо сейчас.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contacts" className="btn-accent">
              Обсудить задачу
            </a>
            <a href="#projects" className="btn-ghost-dark">
              Посмотреть работы
            </a>
          </div>
          <p className="text-sm text-ink-soft">Предоплата 50% · 2 круга правок · Гарантия 2 недели</p>
        </div>

        <div className="relative hidden h-[440px] min-w-0 flex-[1_1_480px] animate-fade-up delay-1 md:block">
          {shots.map((shot, i) => (
            <a
              key={shot.label}
              href={shot.href}
              aria-label={shot.label}
              className={`group absolute overflow-hidden rounded-2xl border border-ink-line shadow-2xl shadow-black/40 transition-transform duration-300 hover:-translate-y-1 hover:border-accent/60 ${shot.box}`}
            >
              <Image
                src={shot.image}
                alt={shot.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 520px"
                className={shot.fit}
                priority={i === 0}
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-ink-text opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                {shot.label} ↓
              </span>
            </a>
          ))}
        </div>

        <a
          href="#ai"
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-ink-line md:hidden"
        >
          <Image
            src={shots[0].image}
            alt={shots[0].alt}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </a>
      </div>
    </section>
  );
}

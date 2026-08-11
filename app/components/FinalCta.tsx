import { contacts } from "@/lib/contacts";

export default function FinalCta() {
  return (
    <section id="contacts" className="scroll-mt-24 pb-16 md:pb-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white md:px-12 md:py-14">
          <div className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-teal/30 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-ice/20 blur-3xl" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Расскажите, какую задачу нужно решить
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Разберёмся, нужен ли вам лендинг, Telegram-бот или связка из нескольких инструментов.
              Предложим понятный вариант без лишних функций.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contacts.telegram} className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-mint-soft">
                Обсудить проект
              </a>
              <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                Посмотреть проекты
              </a>
            </div>
            <dl className="mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-3">
              <div>
                <dt className="text-xs tracking-wide text-white/50 uppercase">Telegram</dt>
                <dd className="mt-1 font-semibold">
                  <a href={contacts.telegram} className="hover:text-white">{contacts.telegram.replace("https://", "")}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-white/50 uppercase">Email</dt>
                <dd className="mt-1 font-semibold">
                  <a href={`mailto:${contacts.email}`} className="hover:text-white">{contacts.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-white/50 uppercase">Телефон</dt>
                <dd className="mt-1 font-semibold">
                  <a href={contacts.phoneHref} className="hover:text-white">{contacts.phone}</a>
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-xs text-white/45">
              Контакты выше — placeholder. Замените значения в `lib/contacts.ts` перед публикацией.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Лендинг под ключ",
    text: "Структура, дизайн, разработка, адаптация под устройства и подготовка к публикации.",
    featured: false,
  },
  {
    title: "Telegram-бот для бизнеса",
    text: "Сценарий общения, приём обращений, уведомления и простая автоматизация повторяющихся действий.",
    featured: false,
  },
  {
    title: "Сайт + автоматизация",
    text: "Единый путь: клиент знакомится с предложением, оставляет обращение, а бизнес получает его в удобном формате.",
    featured: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Услуги</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Что можно заказать у студии
          </h2>
        </div>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className={`card-lift rounded-3xl p-6 md:p-7 ${
                service.featured
                  ? "bg-navy text-white shadow-[0_18px_40px_rgba(15,39,68,0.18)]"
                  : "glass"
              }`}
            >
              {service.featured ? (
                <p className="text-xs font-bold tracking-wide text-mint uppercase">Основной формат</p>
              ) : null}
              <h3 className={`text-xl font-extrabold ${service.featured ? "mt-2" : ""}`}>
                {service.title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed ${service.featured ? "text-white/75" : "text-muted"}`}>
                {service.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

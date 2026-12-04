const points = [
  {
    title: "Сайты",
    text: "Лендинги и сайты, с которых удобно записаться или оставить заявку — особенно с телефона.",
    href: "#sites",
  },
  {
    title: "Боты и автоматизация",
    text: "Telegram- и Discord-боты, запись, CRM и связки систем — чтобы заявки не терялись, а рутина делалась сама.",
    href: "#bots",
  },
  {
    title: "ИИ-ассистенты",
    text: "Ассистенты, которые отвечают живым языком по вашим данным: клиентам в чате или зрителям на стриме.",
    href: "#ai",
  },
];

export default function Value() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl animate-fade-up">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Что я делаю</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Три направления — и в каждом есть работы, которые можно посмотреть ниже.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {points.map((item, i) => (
            <li key={item.title} className={`animate-fade-up ${i === 1 ? "delay-1" : i === 2 ? "delay-2" : ""}`}>
              <a href={item.href} className="glass card-lift block h-full rounded-3xl p-6">
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                <p className="mt-4 text-sm font-bold text-teal">Смотреть работы ↓</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

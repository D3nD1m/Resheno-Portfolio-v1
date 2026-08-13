const points = [
  {
    title: "Понятное предложение",
    text: "Посетитель быстро понимает, чем вы занимаетесь и почему стоит обратиться именно к вам.",
  },
  {
    title: "Удобно с телефона",
    text: "Большая часть клиентов заходит с телефона — интерфейс должен быть ясным и без лишних шагов.",
  },
  {
    title: "Ясное действие",
    text: "Кнопка записи, сообщение или заявка — следующий шаг очевиден и не теряется в дизайне.",
  },
  {
    title: "Обращение доходит",
    text: "После отправки запроса бизнес видит его в удобном формате и может ответить вовремя.",
  },
];

export default function Value() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl animate-fade-up">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Создать красивый сайт — недостаточно, если клиенту неудобно сделать следующий шаг
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Хороший цифровой контакт помогает не только показать услугу, но и провести человека
            до заявки — спокойно и без путаницы.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {points.map((item, i) => (
            <li
              key={item.title}
              className={`glass card-lift rounded-3xl p-6 animate-fade-up ${i === 1 ? "delay-1" : i === 2 ? "delay-2" : i === 3 ? "delay-3" : ""}`}
            >
              <h3 className="text-lg font-extrabold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

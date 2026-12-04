const reasons = [
  "Общаетесь напрямую с тем, кто пишет код",
  "Объясняю без сложных технических терминов",
  "Показываю промежуточный результат",
  "Адаптация под телефон, планшет и компьютер",
  "Без ненужных функций",
  "Поддержка и развитие после запуска",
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
            Делаю сайты, ботов и ИИ-ассистентов — сам, от идеи до запуска. Без менеджеров и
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
            <li key={item} className="glass flex gap-3 rounded-2xl p-4">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-teal" aria-hidden />
              <p className="text-sm font-semibold leading-relaxed">{item}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

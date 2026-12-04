const reasons = [
  "Один исполнитель отвечает за цельный результат",
  "Понятное обсуждение без сложных технических терминов",
  "Адаптация под телефон, планшет и компьютер",
  "Промежуточная демонстрация результата",
  "Проект без ненужных функций",
  "Возможность дальнейшего развития",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">О студии</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Почему «Решено»
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Небольшая digital-студия. Делаем сайты, ботов и ИИ-помощников для локального бизнеса,
            онлайн-сообществ и стримеров — так, чтобы клиенту или зрителю было понятно, а владельцу
            удобно.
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

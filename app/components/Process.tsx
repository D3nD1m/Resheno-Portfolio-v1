const stages = [
  {
    n: "01",
    title: "Обсуждаем задачу",
    text: "Выясняю, кто ваши клиенты, какое действие важно на сайте и как сейчас принимаются обращения.",
  },
  {
    n: "02",
    title: "Формирую структуру и сценарий",
    text: "Собираю понятную структуру страниц и путь клиента — от первого экрана до заявки.",
  },
  {
    n: "03",
    title: "Делаю дизайн",
    text: "Делаю спокойный современный интерфейс под ваш тип бизнеса, без лишнего визуального шума.",
  },
  {
    n: "04",
    title: "Разрабатываю и запускаю",
    text: "Собираю сайт или бота, проверяю на устройствах, публикую и передаю доступы с кратким объяснением.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-bg-soft/50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Как работаю</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Предсказуемый процесс без лишней неопределённости
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Вы всегда понимаете, на каком этапе проект и что будет дальше.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <li key={stage.n} className="glass rounded-3xl p-5">
              <p className="text-sm font-extrabold text-teal">{stage.n}</p>
              <h3 className="mt-2 text-base font-extrabold">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

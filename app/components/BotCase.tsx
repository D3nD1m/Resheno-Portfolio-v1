import type { ReactNode } from "react";

const steps = [
  { title: "Клиент", text: "Пишет в Telegram" },
  { title: "Бот", text: "Принимает обращение" },
  { title: "Опрос", text: "Уточняет детали" },
  { title: "Заявка", text: "Собирает данные" },
  { title: "Админ", text: "Получает уведомление" },
];

const replies = ["Записаться", "Узнать цену", "Часы работы"];

export default function BotCase() {
  return (
    <section id="bot" className="scroll-mt-24 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">Telegram-бот</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Первый контакт без потери заявки
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Бот помогает принять первое обращение, задать необходимые вопросы и передать
              информацию ответственному человеку.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-5">
              {steps.map((step, i) => (
                <li key={step.title} className="glass rounded-2xl p-3 text-center">
                  <p className="text-[11px] font-bold text-teal">{i + 1}</p>
                  <p className="mt-1 text-sm font-extrabold leading-tight break-words">{step.title}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-muted">
              Ниже — демонстрация интерфейса без backend. Сценарий основан на реализованной логике
              приёма обращений и передачи администратору в проектах студии.
            </p>
          </div>

          <div className="glass-strong mx-auto w-full max-w-md rounded-[2rem] p-4 md:p-5" aria-label="Демонстрация переписки с ботом">
            <div className="rounded-[1.5rem] bg-[#0f2744] px-4 py-3 text-white">
              <p className="text-sm font-bold">РЕШЕНО · демо-бот</p>
              <p className="text-xs text-white/70">Демонстрация сценария обращения</p>
            </div>
            <div className="mt-4 space-y-3">
              <Bubble side="bot">Здравствуйте! Чем можем помочь?</Bubble>
              <Bubble side="user">Хочу записаться на услугу</Bubble>
              <Bubble side="bot">Подскажите услугу и удобный день — передам заявку администратору.</Bubble>
              <div className="flex flex-wrap gap-2 px-1">
                {replies.map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-mint bg-white px-3 py-1.5 text-xs font-semibold text-navy"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div className="rounded-2xl border border-mint/70 bg-mint-soft/50 p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-navy/70">Уведомление администратору</p>
                <p className="mt-1 text-sm font-semibold">Новая заявка: запись на услугу</p>
                <p className="mt-1 text-xs text-muted">Клиент уточнил запрос в Telegram · ожидает ответа</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  side,
  children,
}: {
  side: "bot" | "user";
  children: ReactNode;
}) {
  const isUser = side === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser ? "bg-navy text-white" : "bg-white text-navy shadow-sm"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

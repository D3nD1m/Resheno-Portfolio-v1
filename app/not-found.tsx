import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-5 text-center">
      <p className="text-xs font-bold tracking-[0.16em] text-teal uppercase">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">Страница не найдена</h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        Такой страницы нет. Вернитесь на главную и продолжите знакомство со студией.
      </p>
      <Link href="/" className="btn-primary mt-8">
        На главную
      </Link>
    </main>
  );
}

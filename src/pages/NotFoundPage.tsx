import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">Ошибка 404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Маршрут не найден</h1>
      <p className="mt-3 text-slate-600">Такой страницы в каталоге нет.</p>
      <Link
        className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        to="/"
      >
        Перейти в каталог
      </Link>
    </section>
  )
}

import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface ProductPageProps {
  products: Product[]
  status: RequestStatus
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams<{ id: string }>()

  if (status !== 'ready') {
    return <RequestState status={status} />
  }

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-slate-950">Товар не найден</h1>
        <p className="mt-3 text-slate-600">Проверьте адрес или выберите товар из загруженного каталога.</p>
        <Link
          className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          to="/"
        >
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">Карточка товара</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">{product.title}</h1>
      <dl className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-medium text-slate-600">Категория</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{product.category}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-600">Цена</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{product.price}</dd>
        </div>
      </dl>
      <Link
        className="mt-8 inline-flex min-h-11 items-center rounded-lg border border-teal-800 px-4 py-2 font-semibold text-teal-900 transition hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        to="/"
      >
        Вернуться в каталог
      </Link>
    </article>
  )
}

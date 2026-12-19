import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium text-slate-600">{product.category}</p>
      <h3 className="mt-2 text-xl font-bold text-slate-900">{product.title}</h3>
      <p className="mt-4 text-lg font-semibold text-slate-800">Цена: {product.price}</p>
      <div className="mt-auto flex flex-col gap-2 pt-6">
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-800 px-4 py-2 text-center font-semibold text-teal-900 transition hover:bg-teal-50 active:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          to={`/products/${product.id}`}
        >
          Подробнее
        </Link>
        <button
          className="min-h-11 cursor-pointer rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-200 active:bg-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  )
}

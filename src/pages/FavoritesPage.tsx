import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section>
      <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">Избранное</h1>
      {favoriteProducts.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-slate-700">В избранном пока ничего нет</p>
          <Link
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            to="/"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}

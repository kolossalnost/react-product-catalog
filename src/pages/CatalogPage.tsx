import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product, RequestStatus } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.toLowerCase()
  const visibleProducts = query
    ? products.filter((product) => product.title.toLowerCase().includes(normalizedQuery))
    : products

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">30 товаров · один источник</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">Каталог товаров</h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
        Поиск выполняется по названиям уже загруженных товаров без дополнительных запросов.
      </p>
      {status !== 'ready' ? (
        <RequestState status={status} />
      ) : (
        <>
          <SearchForm onSearch={setQuery} />
          <p className="mt-6 text-sm font-medium text-slate-600" aria-live="polite">
            Показано товаров: {visibleProducts.length}
          </p>
          <ProductList
            products={visibleProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        </>
      )}
    </section>
  )
}

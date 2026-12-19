import ProductCard from './ProductCard'
import type { Product } from '../types'

interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductList({ products, favoriteIds, onToggleFavorite }: ProductListProps) {
  if (products.length === 0) {
    return <p className="mt-8 rounded-lg bg-white p-6 text-slate-700" role="status">Ничего не найдено</p>
  }

  return (
    <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  )
}

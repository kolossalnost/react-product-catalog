interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p className="mt-8 rounded-lg bg-white p-6 text-slate-700" role="status">Загрузка товаров…</p>
  }

  return <p className="mt-8 rounded-lg bg-red-50 p-6 font-medium text-red-800" role="alert">Не удалось загрузить товары</p>
}

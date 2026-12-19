import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (!query) {
      setError('Введите название товара')
      return
    }

    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start" onSubmit={handleSubmit} noValidate>
      <div className="flex-1">
        <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="product-search">
          Название товара
        </label>
        <input
          className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-base text-slate-900 outline-none transition placeholder:text-slate-500 hover:border-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Введите хотя бы 2 символа"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
        />
        {error && (
          <p className="mt-2 text-sm font-medium text-red-700" id="search-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <button
        className="min-h-11 cursor-pointer rounded-lg bg-teal-800 px-6 py-2 font-semibold text-white transition hover:bg-teal-900 active:bg-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:mt-8"
        type="submit"
      >
        Найти
      </button>
    </form>
  )
}

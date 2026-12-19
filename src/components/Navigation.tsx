import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Основная навигация">
      <NavLink
        className={({ isActive }) => isActive
          ? 'inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800'
          : 'inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800'}
        to="/"
        end
      >
        Каталог
      </NavLink>
      <NavLink
        className={({ isActive }) => isActive
          ? 'inline-flex min-h-11 items-center rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800'
          : 'inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800'}
        to="/favorites"
      >
        Избранное ({favoriteCount})
      </NavLink>
    </nav>
  )
}

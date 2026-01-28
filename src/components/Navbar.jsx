import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { applyTheme, getInitialTheme, toggleTheme } from '../utils/theme'

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'rounded-lg px-3 py-2 text-sm font-semibold transition',
          isActive
            ? 'bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-slate-100'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10',
        ].join(' ')
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const t = getInitialTheme()
    setTheme(t)
    applyTheme(t)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              E
            </span>
            <span>E-Learning</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/courses">Courses</NavItem>
            <NavItem to="/dashboard">Dashboard</NavItem>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-ghost"
              aria-label="Toggle theme"
              title="Toggle theme"
              onClick={() => setTheme((t) => toggleTheme(t))}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            {isAuthenticated ? (
              <>
                <span className="hidden text-sm text-slate-600 dark:text-slate-300 sm:block">
                  Signed in as <span className="font-semibold text-slate-900 dark:text-slate-100">{user?.name}</span>
                </span>
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    dispatch(logout())
                    navigate('/')
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            )}
          </div>
        </div>

        <nav className="flex items-center gap-1 pb-3 md:hidden">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/courses">Courses</NavItem>
          <NavItem to="/dashboard">Dashboard</NavItem>
          {!isAuthenticated ? <NavItem to="/login">Login</NavItem> : null}
        </nav>
      </div>
    </header>
  )
}


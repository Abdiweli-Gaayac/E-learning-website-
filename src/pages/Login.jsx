import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { login, register } from '../features/auth/authSlice'

export default function Login() {
  const { isAuthenticated } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const [mode, setMode] = useState('login') // login | register
  const [name, setName] = useState('Student')
  const [email, setEmail] = useState('student@example.com')
  const [password, setPassword] = useState('password')

  if (isAuthenticated) return <Navigate to={from} replace />

  return (
    <div className="container-page py-10">
      <div className="mx-auto w-full max-w-md">
        <div className="card p-6">
          <div className="flex items-end justify-between gap-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              {mode === 'login' ? 'Login' : 'Register'}
            </h1>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                className={[
                  'rounded-md px-3 py-1.5 text-sm font-semibold transition',
                  mode === 'login' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50',
                ].join(' ')}
                onClick={() => setMode('login')}
                type="button"
              >
                Login
              </button>
              <button
                className={[
                  'rounded-md px-3 py-1.5 text-sm font-semibold transition',
                  mode === 'register' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50',
                ].join(' ')}
                onClick={() => setMode('register')}
                type="button"
              >
                Register
              </button>
            </div>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Frontend-only demo — no backend. Your session is saved in LocalStorage.
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (mode === 'register') dispatch(register({ name, email, password }))
              else dispatch(login({ email, password }))
              navigate(from, { replace: true })
            }}
          >
            {mode === 'register' ? (
              <div>
                <label className="text-sm font-semibold text-slate-700">Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-indigo-600/30 focus:ring-4"
                  placeholder="Your name"
                  required
                />
              </div>
            ) : null}
            <div>
              <label className="text-sm font-semibold text-slate-700">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-indigo-600/30 focus:ring-4"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-indigo-600/30 focus:ring-4"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="mt-4 text-xs text-slate-600">
            Back to <Link to="/" className="font-semibold text-indigo-700 hover:underline">Home</Link>
          </p>
        </div>
      </div>
    </div>
  )
}


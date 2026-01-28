import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../features/courses/coursesSlice'
import CourseCard from '../components/CourseCard'

export default function Home() {
  const dispatch = useDispatch()
  const { items, status } = useSelector((s) => s.courses)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses())
  }, [dispatch, status])

  const topCourses = items.slice(0, 3)

  return (
    <div className="container-page py-10">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Learn faster. Track progress. Stay consistent.
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Professional E-Learning experience, frontend-only
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Browse curated courses, watch lessons, and track your progress — all stored safely in your browser using
            LocalStorage.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/courses" className="btn btn-primary">
              Explore courses
            </Link>
            <Link to="/dashboard" className="btn btn-ghost">
              Go to dashboard
            </Link>
          </div>
        </div>

        <div className="card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Redux Toolkit</p>
              <p className="mt-1 text-sm text-slate-600">Scalable state management</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">React Router</p>
              <p className="mt-1 text-sm text-slate-600">Multi-page experience</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Axios</p>
              <p className="mt-1 text-sm text-slate-600">Loads local course JSON</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">LocalStorage</p>
              <p className="mt-1 text-sm text-slate-600">Auth + progress persistence</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Popular courses</h2>
            <p className="mt-1 text-sm text-slate-600">Start with hand-picked beginner-friendly paths.</p>
          </div>
          <Link to="/courses" className="btn btn-ghost">
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topCourses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
          {status === 'loading' ? (
            <div className="card p-6 text-sm text-slate-600">Loading courses…</div>
          ) : null}
        </div>
      </section>
    </div>
  )
}


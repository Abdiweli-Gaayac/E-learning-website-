import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../features/courses/coursesSlice'
import CourseCard from '../components/CourseCard'

export default function Courses() {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((s) => s.courses)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All')

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses())
  }, [dispatch, status])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((c) => {
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      const matchesLevel = level === 'All' || c.level === level
      return matchesQuery && matchesLevel
    })
  }, [items, query, level])

  return (
    <div className="container-page py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Courses</h1>
          <p className="mt-1 text-sm text-slate-600">Search, filter, and start learning.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses…"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-indigo-600/30 focus:ring-4 sm:w-72"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-indigo-600/30 focus:ring-4 sm:w-44"
          >
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
      </div>

      {status === 'loading' ? (
        <div className="mt-6 card p-6">
          <p className="text-sm font-semibold text-slate-900">Loading courses</p>
          <p className="mt-1 text-sm text-slate-600">Please wait while we fetch the latest catalog…</p>
        </div>
      ) : null}
      {status === 'failed' ? (
        <div className="mt-6 card border-red-200 bg-red-50 p-6">
          <p className="text-sm font-semibold text-red-800">Couldn’t load courses</p>
          <p className="mt-1 text-sm text-red-700">{error}</p>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>

      {status === 'succeeded' && filtered.length === 0 ? (
        <div className="mt-6 card p-6 text-sm text-slate-600">No courses match your search.</div>
      ) : null}
    </div>
  )
}


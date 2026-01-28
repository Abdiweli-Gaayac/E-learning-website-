import { Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProgressBar from '../components/ProgressBar'
import { fetchCourses } from '../features/courses/coursesSlice'
import { markLessonComplete, resetCourseProgress } from '../features/progress/progressSlice'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { user } = useSelector((s) => s.auth)
  const { items: courses, status: coursesStatus } = useSelector((s) => s.courses)
  const { byCourse, enrolled = [] } = useSelector((s) => s.progress)
  const [expandedCourseId, setExpandedCourseId] = useState(null)

  useEffect(() => {
    if (coursesStatus === 'idle') dispatch(fetchCourses())
  }, [dispatch, coursesStatus])

  const enrolledCourses = useMemo(
    () => courses.filter((c) => enrolled.includes(c.id)),
    [courses, enrolled],
  )

  const rows = useMemo(() => {
    return enrolledCourses.map((c) => {
      const completedLessonIds = byCourse[c.id]?.completedLessonIds || []
      const lessons = Array.isArray(c.lessons) && c.lessons.length
        ? c.lessons
        : Array.from({ length: Number(c.lessonsCount || 0) }, (_, idx) => ({
            id: `l${idx + 1}`,
            title: `Lesson ${idx + 1}`,
            length: '—',
            videoUrl: c.videoUrl,
          }))

      const total = lessons.length || 0
      const completed = completedLessonIds.length
      const percent = total ? Math.round((completed / total) * 100) : 0

      const nextLesson = lessons.find((l) => !completedLessonIds.includes(l.id)) || null
      return { course: c, lessons, completedLessonIds, completed, total, percent, nextLesson }
    })
  }, [enrolledCourses, byCourse])

  return (
    <div className="container-page py-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Welcome back, <span className="font-semibold text-slate-900">{user?.name}</span>.
          </p>
        </div>
        <Link to="/courses" className="btn btn-primary sm:w-auto">
          Browse courses
        </Link>
      </div>

      {coursesStatus === 'loading' ? (
        <div className="mt-6 card p-6">
          <p className="text-sm font-semibold text-slate-900">Loading your dashboard</p>
          <p className="mt-1 text-sm text-slate-600">Fetching enrolled courses and progress…</p>
        </div>
      ) : null}

      {coursesStatus !== 'loading' && enrolledCourses.length === 0 ? (
        <div className="mt-6 card p-8">
          <h2 className="text-lg font-bold text-slate-900">No enrolled courses yet</h2>
          <p className="mt-2 text-sm text-slate-600">
            Enroll in a course to track your progress and mark lessons as completed.
          </p>
          <div className="mt-5">
            <Link to="/courses" className="btn btn-primary">
              Explore courses
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {rows.map((r) => {
          const isExpanded = expandedCourseId === r.course.id
          return (
            <div key={r.course.id} className="card overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold text-slate-900">{r.course.title}</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {r.completed}/{r.total} lessons completed
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link to={`/courses/${r.course.id}`} className="btn btn-ghost">
                      Open
                    </Link>
                    <button
                      className="btn btn-ghost"
                      onClick={() => setExpandedCourseId(isExpanded ? null : r.course.id)}
                    >
                      {isExpanded ? 'Hide' : 'Lessons'}
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <ProgressBar value={r.percent} />
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-600">
                    Next:{' '}
                    <span className="font-semibold text-slate-900">
                      {r.nextLesson ? r.nextLesson.title : 'All done!'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      className="btn btn-primary disabled:cursor-default disabled:bg-slate-300 disabled:text-slate-700"
                      disabled={!r.nextLesson}
                      onClick={() => {
                        if (!r.nextLesson) return
                        dispatch(markLessonComplete({ courseId: r.course.id, lessonId: r.nextLesson.id }))
                      }}
                    >
                      Mark next lesson complete
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => dispatch(resetCourseProgress({ courseId: r.course.id }))}
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {isExpanded ? (
                <div className="border-t border-slate-200 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-600">Lessons</p>
                  <ul className="space-y-2">
                    {r.lessons.map((lesson) => {
                      const done = r.completedLessonIds.includes(lesson.id)
                      return (
                        <li key={lesson.id}>
                          <button
                            className={[
                              'flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition',
                              done
                                ? 'border-emerald-200 bg-emerald-50'
                                : 'border-slate-200 bg-white hover:bg-slate-50',
                            ].join(' ')}
                            onClick={() => {
                              if (done) return
                              dispatch(markLessonComplete({ courseId: r.course.id, lessonId: lesson.id }))
                            }}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900">{lesson.title}</p>
                              <p className="mt-0.5 text-xs text-slate-600">{lesson.length}</p>
                            </div>
                            <span
                              className={[
                                'shrink-0 rounded-full px-2 py-1 text-xs font-bold',
                                done ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700',
                              ].join(' ')}
                            >
                              {done ? 'Completed' : 'Mark'}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}


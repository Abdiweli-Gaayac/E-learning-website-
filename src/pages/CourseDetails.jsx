import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../features/courses/coursesSlice'
import VideoPlayer from '../components/VideoPlayer'
import ProgressBar from '../components/ProgressBar'
import { enrollCourse, markLessonComplete, resetCourseProgress } from '../features/progress/progressSlice'

export default function CourseDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { items, status } = useSelector((s) => s.courses)
  const progress = useSelector((s) => s.progress.byCourse[id]?.completedLessonIds || [])
  const enrolled = useSelector((s) => s.progress.enrolled || [])

  const course = useMemo(() => items.find((c) => c.id === id), [items, id])
  const [activeLessonId, setActiveLessonId] = useState(null)

  const lessons = useMemo(() => {
    if (!course) return []
    if (Array.isArray(course.lessons) && course.lessons.length) return course.lessons
    const count = Number(course.lessonsCount || 0)
    return Array.from({ length: count }, (_, idx) => ({
      id: `l${idx + 1}`,
      title: `Lesson ${idx + 1}`,
      length: '—',
      videoUrl: course.videoUrl,
    }))
  }, [course])

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCourses())
  }, [dispatch, status])

  useEffect(() => {
    if (lessons.length) setActiveLessonId(lessons[0].id)
  }, [id, lessons])

  const activeLesson = lessons.find((l) => l.id === activeLessonId)

  const percent = useMemo(() => {
    const total = lessons.length || 0
    if (!total) return 0
    return Math.round((progress.length / total) * 100)
  }, [lessons.length, progress.length])

  if (status === 'loading' && !course) {
    return (
      <div className="container-page py-10">
        <div className="card p-6 text-sm text-slate-600">Loading course…</div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="container-page py-10">
        <div className="card p-6">
          <h1 className="text-lg font-bold text-slate-900">Course not found</h1>
          <p className="mt-1 text-sm text-slate-600">
            Go back to <Link className="text-indigo-700 underline" to="/courses">courses</Link>.
          </p>
        </div>
      </div>
    )
  }

  const isEnrolled = enrolled.includes(course.id)

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <Link to="/courses" className="text-sm font-semibold text-indigo-700 hover:underline">
          ← Back to Courses
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VideoPlayer title={activeLesson?.title} url={activeLesson?.videoUrl} />
          <div className="mt-6 card p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{course.title}</h1>
                <p className="mt-1 text-sm text-slate-600">{course.description}</p>
                <p className="mt-2 text-sm font-semibold text-slate-700">Instructor: {course.instructor}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {course.level}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {course.duration}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {course.lessonsCount} lessons
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-stretch gap-2 sm:items-end">
                <button
                  className="btn btn-primary w-full sm:w-auto disabled:cursor-default disabled:bg-slate-300 disabled:text-slate-700"
                  disabled={isEnrolled}
                  onClick={() => {
                    if (!isEnrolled) {
                      dispatch(enrollCourse({ courseId: course.id }))
                    }
                  }}
                >
                  {isEnrolled ? 'Enrolled' : 'Enroll Course'}
                </button>
                {isEnrolled ? (
                  <p className="text-xs text-slate-600">You are enrolled in this course.</p>
                ) : (
                  <p className="text-xs text-slate-600">Enroll to start tracking your progress.</p>
                )}
              </div>
            </div>
            <div className="mt-6">
              <ProgressBar value={percent} />
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (!activeLesson) return
                    dispatch(markLessonComplete({ courseId: course.id, lessonId: activeLesson.id }))
                  }}
                >
                  Mark current lesson complete
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => dispatch(resetCourseProgress({ courseId: course.id }))}
                >
                  Reset progress
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="card overflow-hidden">
            <div className="border-b border-slate-200 p-4">
              <h2 className="text-sm font-bold text-slate-900">Lessons</h2>
              <p className="mt-1 text-xs text-slate-600">
                {progress.length}/{lessons.length} completed
              </p>
            </div>
            <ul className="divide-y divide-slate-200">
              {lessons.map((lesson) => {
                const done = progress.includes(lesson.id)
                const active = lesson.id === activeLessonId
                return (
                  <li key={lesson.id}>
                    <button
                      className={[
                        'flex w-full items-start justify-between gap-3 p-4 text-left transition',
                        active ? 'bg-indigo-50' : 'hover:bg-slate-50',
                      ].join(' ')}
                      onClick={() => setActiveLessonId(lesson.id)}
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{lesson.title}</p>
                        <p className="mt-1 text-xs text-slate-600">{lesson.length}</p>
                      </div>
                      <span
                        className={[
                          'mt-0.5 rounded-full px-2 py-1 text-xs font-bold',
                          done ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-700',
                        ].join(' ')}
                      >
                        {done ? 'Done' : 'Todo'}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}


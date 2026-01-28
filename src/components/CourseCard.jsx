import { Link } from 'react-router-dom'

export default function CourseCard({ course }) {
  return (
    <div className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-40 w-full">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
          {course.level}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900">{course.title}</h3>
          <div className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
            {course.level}
          </div>
        </div>
        <p className="mt-1 text-xs font-semibold text-slate-600">By {course.instructor}</p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{course.description}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-600">
          <span>{course.duration}</span>
          <span>{course.lessonsCount} lessons</span>
        </div>
        <div className="mt-4">
          <Link to={`/courses/${course.id}`} className="btn btn-primary w-full">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}


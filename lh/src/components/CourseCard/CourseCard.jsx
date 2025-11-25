import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
      <img
        className="w-full h-40 object-cover rounded"
        src={course.thumbnail}
        alt={course.title}
      />

      <div className="mt-3">
        <div className="text-lg font-semibold dark:text-white">
          {course.title}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-300">
          {course.lessonsCount} lessons • {course.category}
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            to={`/course/${course.id}`}
            className="px-3 py-1 bg-indigo-600 text-white rounded"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
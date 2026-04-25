import { Link } from "react-router-dom";

const AlgorithmCard = ({ course }) => {
  return (
    <div>
        <Link
      to={course.path}
      className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition block"
    >
      <h2 className="text-xl font-semibold mb-2">
        {course.title}
      </h2>

      <p className="text-gray-600 text-sm mb-3">
        {course.description}
      </p>

      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
        {course.level}
      </span>
    </Link>
    </div>
  )
}

export default AlgorithmCard

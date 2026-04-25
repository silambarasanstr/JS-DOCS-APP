import { Link, useParams } from "react-router-dom";
import algorithmCourses from "../data/algorithmCourses";

const AlgorithmDetails = () => {
  const { topic } = useParams();

  const course = algorithmCourses.find(
    (item) => item.path.split("/").pop() === topic
  );

  if (!course) {
    return (
      <h1 className="text-center mt-10 text-xl font-semibold text-red-500">
        Course Not Found
      </h1>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow border p-6 mb-6">
        <h1 className="text-3xl font-bold mb-2">
          {course.title}
        </h1>

        <p className="text-gray-600 mb-4">
          {course.description}
        </p>

        <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
          {course.level}
        </span>
      </div>

      {/* Lessons Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Lessons
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {course.lessons.map((lesson, index) => (
            <Link
              key={index}
              to={lesson.path}
              className="block p-4 bg-white rounded-xl shadow hover:shadow-md hover:-translate-y-1 transition border"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-800">
                  {lesson.title}
                </h3>

                <span className="text-sm text-gray-400">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlgorithmDetails;
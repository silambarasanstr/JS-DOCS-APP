import algorithmCourses from "../data/algorithmCourses";
import AlgorithmCard from "../components/common/AlgorithmCard";

const AlgorithmContainers = () => {
  return (
    <div className="mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Algorithm Courses
      </h1>

      <div className="grid md:grid-cols-5 gap-6">
        {algorithmCourses.map((course, index) => (
          <AlgorithmCard key={index} course={course} />
        ))}
      </div>
    </div>
  )
}

export default AlgorithmContainers

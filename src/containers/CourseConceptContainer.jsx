import { useParams } from "react-router-dom";
import courseStructure from "../data/courseStructure";
import CourseConceptView from "../components/CourseConceptView";

const CourseConceptContainer = () => {
  const { category } = useParams();
  const categoryData = courseStructure[category] || null;

  return (
    <div>
      <CourseConceptView
        category={category}
        categoryData={categoryData}
        concepts={categoryData?.concepts || []}
      />
    </div>
  );
};

export default CourseConceptContainer;

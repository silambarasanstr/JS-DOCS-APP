import ConceptCard from "./common/ConceptCard";

const CourseConceptView = ({ category, categoryData, concepts }) => {
  if (!category) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-red-500">Concept Not Found</h1>
        <p className="text-gray-500 mt-2">
          Please select a valid concept from the sidebar.
        </p>
      </div>
    );
  }

  return (
    <div className="">
      <ConceptCard
        category={category}
        categoryData={categoryData}
        concepts={concepts}
      />
    </div>
  );
};

export default CourseConceptView;

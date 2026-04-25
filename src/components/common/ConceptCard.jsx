import { Link } from "react-router-dom";

const ConceptCard = ({ category, categoryData, concepts }) => {
 
  if (!concepts || concepts.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="bg-gray-50 border rounded-xl p-4 shadow">
       
        <p className="text-2xl  font-bold mb-3">{category}</p>

        <div className="text-gray-600 ">
          {Array.isArray(categoryData.description) ? (
            categoryData.description.map((item, index) => (
              <p key={index} className="mb-2">
                {item}
              </p>
            ))
          ) : (
            <p className="mb-2">{categoryData.description}</p>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className="badge">{concepts.length} concepts</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {concepts.map((concept, index) => (
          <Link
            key={index}
            to={`/courses/${category}/${concept}`}
            className="bg-gray-50 border rounded-xl p-5 shadow"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700  flex items-center justify-center">
                {index + 1}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 ">{concept}</h3>
                <p className="text-xs text-gray-500 mt-0.5">Click to explore</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ConceptCard;

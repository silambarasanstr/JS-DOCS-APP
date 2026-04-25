// components/CategoryCard.jsx
import MethodBadge from "./MethodBadge";

const CategoryCard = ({ item }) => {
  return (
    <div className="relative p-[1px] border cursor-pointer rounded-2xl shadow bg-white">
      
      {/* Inner Card */}
      <div className="h-full p-5 ">
        
        {/* Title */}
        <h2 className="mb-2 text-lg font-semibold text-gray-800">
          {item.title}
        </h2>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          {item.description}
        </p>

        {/* Divider */}
        <div className="w-12 h-1 mb-4 rounded bg-gradient-to-r from-green-500 to-blue-500"></div>

        {/* Methods */}
        <div className="flex flex-wrap gap-2">
          {item.methods.map((method, index) => (
            <MethodBadge key={index} name={method} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default CategoryCard;
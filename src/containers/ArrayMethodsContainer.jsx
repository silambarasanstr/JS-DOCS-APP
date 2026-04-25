// containers/ArrayMethodsContainer.jsx
import { arrayData } from "../data/arrayData";
import CategoryCard from "../components/CategoryCard";

const ArrayMethodsContainer = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {arrayData.map((item, index) => (
        <CategoryCard key={index} item={item} />
      ))}
    </div>
  );
};

export default ArrayMethodsContainer;

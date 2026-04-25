// containers/StringMethodsContainer.jsx
import { stringDataHome } from "../data/stringData";
import CategoryCard from "../components/CategoryCard";
import { Link } from "react-router-dom";

const StringMethodsContainer = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {stringDataHome.map((item, index) => (
        <CategoryCard key={index} item={item} />
      ))}
    </div>
  );
};

export default StringMethodsContainer;

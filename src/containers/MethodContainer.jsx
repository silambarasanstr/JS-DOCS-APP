import { useParams } from "react-router-dom";
import MethodView from "../components/MethodView";
import { methodData } from "../data/methodData";

const MethodContainer = () => {
  const { category, concept } = useParams();

  // access method dynamically
  const method = methodData[category]?.[concept];

  if (!method) {
    return <div>Method not found</div>;
  }

  return (
    <div>
      <MethodView method={method} />
    </div>
  );
};

export default MethodContainer;

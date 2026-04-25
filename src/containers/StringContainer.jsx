import { stringData } from "../data/stringData";
import Table from "../components/common/Table";

const StringContainer = () => {
  return (
    <div className="px-6">
      <div className="p-20 mt-5 mb-1 text-3xl font-bold text-center text-white bg-blue-300">
        📘 JavaScript String Methods Overview
      </div>

      <Table title="String Methods" data={stringData} />
    </div>
  );
};

export default StringContainer;

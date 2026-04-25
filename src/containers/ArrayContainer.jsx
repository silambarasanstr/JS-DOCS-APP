import {
  immutableMethods,
  mutableMethods,
  specialMethods,
} from "../data/arrayData";
import Table from "../components/common/Table";

const ViewContainer = () => {
  return (
    <div className="px-6">
      <div className="p-20 mt-5 mb-1 text-3xl font-bold text-center text-white bg-blue-300">
        📘 JavaScript Array Methods Overview
      </div>

      <Table
        title="Immutable Methods 👉 Original array change ஆகாது "
        data={immutableMethods}
      />
      <Table
        title="Mutable Methods 👉 Original array change ஆகும்"
        data={mutableMethods}
      />
      <Table
        title="Special Methods 👉 Array change செய்யாது / new array return செய்யாது 👉 value / boolean return செய்யும்"
        data={specialMethods}
      />
    </div>
  );
};

export default ViewContainer;

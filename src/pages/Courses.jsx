import { Outlet, useParams, Link } from "react-router-dom";

import Sidebar from "../components/Sidebar";

const Courses = () => {
  return (
    <div className="container  max-w-7xl  mx-auto grid grid-cols-12 gap-8">
      {/* Content */}
      <div className="col-span-9 bg-white rounded-xl mt-10">
        <Outlet />
      </div>

      {/* Sidebar */}
      <div className="col-span-3">
        <Sidebar />
      </div>
    </div>
  );
};

export default Courses;

import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

const NavBar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-green-600 font-semibold"
      : "text-gray-500 hover:text-black";

  return (
    <div className="sticky top-0 bg-white border-b z-10">
      <div className="container flex items-center justify-between p-5 mx-auto">
        <Link to="/">
          <h2 className="text-xl font-bold ">JAVASCRIPT DOCUMENTATION</h2>
        </Link>

        <nav className="flex items-center justify-end space-x-6 ">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/object" end className={linkClass}>
            Object
          </NavLink>

          <NavLink to="/courses" className={linkClass}>
            Courses
          </NavLink>

          <NavLink to="/array" className={linkClass}>
            Array
          </NavLink>
          <NavLink to="/string" className={linkClass}>
            String
          </NavLink>
          <NavLink to="/algorithm" className={linkClass}>
            Algorithms
          </NavLink>
        </nav>
      </div>
    </div>
  );
};

export default NavBar;

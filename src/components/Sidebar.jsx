import { NavLink, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import courseStructure from "../data/courseStructure";

const Sidebar = () => {
  const { category } = useParams();
  const [openConcept, setOpenConcept] = useState(null);

  const concepts = Object.entries(courseStructure).map(([key, value]) => ({
    name: key,
    label: key,

    methods: value.concepts?.map((method) => ({
      name: method,
      label: `${method}()`,
    })),
  }));

  console.log(concepts);

  const toggleConcept = (name) => {
    setOpenConcept(openConcept === name ? null : name);
  };

  useEffect(() => {
    if (category) {
      setOpenConcept(category);
    }
  }, [category]);

  return (
    <aside className="sticky top-24 bg-gray-50 p-5 border rounded-2xl shadow-sm w-64 mt-10 overflow-y-auto">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Course Content</h2>

      <ul className="space-y-2">
        {concepts.map((item) => (
          <li key={item.name}>
            <div className="flex items-center justify-between">
              <NavLink
                to={`/courses/${item.name}`}
                className={({ isActive }) =>
                  `flex-1 px-4 py-2 rounded-lg ${
                    isActive
                      ? "bg-green-100 text-green-700 font-semibold"
                      : "text-gray-700 border"
                  }`
                }
              >
                {item.label}
              </NavLink>

              {item.methods && (
                <button
                  onClick={() => toggleConcept(item.name)}
                  className="ml-2 bg-green-100 text-green-700 px-3 py-1 rounded-lg"
                >
                  {openConcept === item.name ? "−" : "+"}
                </button>
              )}
            </div>

            {item.methods && openConcept === item.name && (
              <ul className="pl-6 mt-2 space-y-1">
                {item.methods.map((method) => (
                  <li key={method.name}>
                    <NavLink
                      to={`/courses/${item.name}/${method.name}`}
                      className={({ isActive }) =>
                        `block px-4 py-2 rounded-md ${
                          isActive
                            ? "bg-blue-500 text-white"
                            : "text-gray-500 hover:bg-gray-200"
                        }`
                      }
                    >
                      {method.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;

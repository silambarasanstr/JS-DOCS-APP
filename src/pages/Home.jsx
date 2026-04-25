import React from "react";
import { Link, NavLink } from "react-router-dom";
import ArrayMethodsContainer from "../containers/ArrayMethodsContainer";
import StringMethodsContainer from "../containers/StringMethodsContainer";

const Home = () => {
  return (
    <>
      {/* 🔥 HERO SECTION */}
      <section className="py-20 border ">
        <div className="px-6 mx-auto text-center max-w-8xl md:text-left">
          <span className="text-sm font-semibold tracking-widest text-green-600 uppercase">
            🚀 Learning Platform
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-gray-800 md:text-6xl">
            Learn <span className="text-green-600">Web Development</span>
          </h1>

          <p className="max-w-2xl mt-6 text-lg text-gray-600">
            Master JavaScript, React, and modern web technologies with simple
            explanations, real-world examples, and hands-on practice.
          </p>

          {/* 🔘 BUTTON GROUP */}
          <div className="flex flex-col gap-4 mt-8 sm:flex-row">
            <NavLink
              to="/courses"
              className="px-6 py-3 text-lg text-center text-white transition bg-green-600 shadow rounded-xl hover:bg-green-700"
            >
              Start Learning
            </NavLink>

          
          </div>
        </div>
      </section>

      {/* 📚 CONTENT SECTION */}
      <section className="mt-10 p-6 ">
        <div className="mx-auto max-w-8xl ">
          <div className="flex justify-between  mb-4">
            <h1 className="mb-1 text-3xl font-bold text-center text-gray-800">
              📘 JS Array Methods
            </h1>
            <Link
              to="/view"
              className="px-4 py-2 text-sm font-medium text-green-600 transition border border-green-600 rounded-lg hover:bg-green-50"
            >
              View All →
            </Link>
          </div>

          <div className="rounded-2xl">
            <ArrayMethodsContainer />
          </div>
        </div>
      </section>

      <section className="py-2 p-6 ">
        <div className="mx-auto max-w-8xl">
          <div className="flex justify-between  mb-4">
            <h1 className="mb-1 text-3xl font-bold text-center text-gray-800">
              📘 JS String Methods
            </h1>
            <Link
              to="/string"
              className="px-4 py-2 text-sm font-medium text-green-600 transition border border-green-600 rounded-lg hover:bg-green-50"
            >
              View All →
            </Link>
          </div>

          <div className="bg-white rounded-2xl ">
            <StringMethodsContainer />
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import Courses from "../pages/Courses";
import CourseConceptContainer from "../containers/CourseConceptContainer";
import MethodContainer from "../containers/MethodContainer";
import ArrayContainer from "../containers/ArrayContainer";
import StringContainer from "../containers/StringContainer";
import AlgorithmContainers from "../containers/AlgorithmContainers";
import AlgorithmDetails from "../containers/AlgorithmDetails";
import LessonDetails from "../containers/LessonDetails";
import ObjectContainer from "../containers/ObjectContainer";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/object" element={<ObjectContainer />} />

          <Route path="/courses" element={<Courses />}>
            <Route path=":category" element={<CourseConceptContainer />} />
            <Route path=":category/:concept" element={<MethodContainer />} />
          </Route>

          <Route path="/array" element={<ArrayContainer />} />
          <Route path="/string" element={<StringContainer />} />

          <Route path="/algorithm" element={<AlgorithmContainers />} />
          <Route path="/algorithm/:topic" element={<AlgorithmDetails />} />
          <Route path="/algorithm/:topic/:lesson" element={<LessonDetails />} />
        </Route>

        <Route path="*" element={"Not Found"} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

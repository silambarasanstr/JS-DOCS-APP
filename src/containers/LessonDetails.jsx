import { useParams } from "react-router-dom";

const LessonDetails = () => {
  const { topic, lesson } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        {topic} - {lesson}
      </h1>
    </div>
  );
};

export default LessonDetails;
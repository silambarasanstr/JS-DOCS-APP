// components/MethodBadge.jsx
const MethodBadge = ({ name }) => {
  return (
    <span className="px-3 py-1 text-sm text-blue-700 bg-blue-100 rounded-full">
      {name}
    </span>
  );
};

export default MethodBadge;
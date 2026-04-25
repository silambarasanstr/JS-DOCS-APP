const MethodView = ({ method }) => {
  if (!method) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-red-500">Method Not Found</h1>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Title */}
      <h1 className="text-3xl font-bold">{method.title}</h1>

      {/* Syntax */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Syntax</h2>
        <pre className="bg-gray-100 p-4 rounded border-2 border-gray-300">
          <code>{method.syntax}</code>
        </pre>
      </div>

      {/* Parameters */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Parameters</h2>
        <ul className="list-disc ml-6 space-y-1">
          {method.parameters.map((param, index) => (
            <li key={index}>{param}</li>
          ))}
        </ul>
      </div>

      {/* Example */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Example</h2>
        <pre className="bg-gray-100 p-4 rounded border-2 border-gray-300">
          <code>{method.example}</code>
        </pre>
      </div>
    </div>
  );
};

export default MethodView;

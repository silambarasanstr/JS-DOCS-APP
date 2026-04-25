const CodeBlock = ({ code }) => {
  return (
    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
      <code>{code}</code>
    </pre>
  );
};

export default CodeBlock;
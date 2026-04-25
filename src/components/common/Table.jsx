const Table = ({ data, title }) => {
  if (!data || data.length === 0) {
    return <p className="text-center text-gray-500">No Data Found</p>;
  }

  const headers = Object.keys(data[0]);

  return (
    <div className="mt-6 overflow-x-auto">
      <h2 className="mb-4 font-bold text-green-600 uppercase text-1xl">{title}</h2>
      <table className="w-full overflow-hidden text-sm border border-black shadow">
        {/* Table Head */}
        <thead className="text-white bg-black cursor-pointer">
          <tr>
            {headers.map((item, index) => (
              <th key={index} className="p-3 text-left border">
                {item.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="cursor-pointer">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="transition odd:bg-gray-100 even:bg-white "
            >
              {headers.map((key, colIndex) => (
                <td key={colIndex} className="p-3 border">
                  {Array.isArray(row[key]) ? row[key].join(", ") : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

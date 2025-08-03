function Table() {
    const tableheading = [
    {
        colname: "Avatar",
        icon: "👤"
    },
    {
        colname: "Name",
        icon: "📋"
    },
    {
        colname: "Status",
        icon: "✅"
    },
    ]
    const tabledata = [{
        avatar:"👨🏻‍💼",
        name: "Alice",
        status: "Active"
    },
    {
        avatar:"👨🏻‍💼",
        name: "Bob",
        status: "Inactive"
    }
]
  return (
    <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">📊User Data</h2>
        <table className="border border-collapse min-w-full">
            <thead>
                <tr>
                    {tableheading.map((heading,index) => (
                        <th key={index} className="bg-gray-400 border border-gray-300 px-4 py-2">
                            {heading.icon} {heading.colname}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                    {tabledata.map((data,index) => (
                    <tr>
                        <td className="border border-gray-300 px-4 py-2">
                            {data.avatar}
                        </td>
                        <td className="border border-gray-300 px-4 py-2">{data.name}</td>
                        <td className={`border border-gray-300 px-4 py-2 ${data.status=="Active" ?`text-green-500` : `text-red-500`}`}>{data.status}</td>
                        {/* Ternery Operator */}
                    </tr>
                    ))}
            </tbody>
        </table>
    </div>
  );
}

export default Table;

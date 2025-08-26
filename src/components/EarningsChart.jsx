import { LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function EarningsChart() {
  const data = [
    { name: "Mon", earning: 1000, value: 400 },
    { name: "Tue", earning: 1200, value: 800 },
    { name: "Wed", earning: 800, value: 500 },
    { name: "Thu", earning: 1600, value: 1000 },
    { name: "Fri", earning: 2000, value: 1200 },
    { name: "Sat", earning: 1500, value: 700 },
    { name: "Sun", earning: 1700, value: 900 },
  ];

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-md text-white">
      <h3 className="text-sm text-gray-400 mb-4">Total Earnings</h3>

      {/* Line Chart */}
      <div className="mb-8">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <Line type="monotone" dataKey="earning" stroke="#3b82f6" strokeWidth={2} />
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" barSize={40} radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default EarningsChart
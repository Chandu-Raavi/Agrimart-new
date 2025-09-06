import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalProducts: 0,
    salesReport: [],
  });

  const [filter, setFilter] = useState({
    startDate: "",
    endDate: "",
  });

  // Fetch dashboard data
  const fetchData = async () => {
    try {
      const params = {};
      if (filter.startDate && filter.endDate) {
        params.startDate = filter.startDate;
        params.endDate = filter.endDate;
      }
      const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
        params,
      });
      setDashboard(res.data);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setDashboard({ totalUsers: 0, totalProducts: 0, salesReport: [] });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  const applyFilter = () => {
    fetchData();
  };

  // ✅ Ensure numbers (not strings) when summing
  const totalRevenue = dashboard.salesReport.reduce(
    (acc, item) => acc + Number(item.totalRevenue || 0),
    0
  );

  const formattedRevenue = totalRevenue.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  });

  return (
    <div className="p-8 bg-gradient-to-r from-gray-50 to-gray-100 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-green-700">
        Admin Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-xl font-semibold">Total Users</h2>
          <p className="text-3xl font-bold mt-2">{dashboard.totalUsers}</p>
        </div>
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-xl font-semibold">Total Products</h2>
          <p className="text-3xl font-bold mt-2">{dashboard.totalProducts}</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-xl font-semibold">Total Revenue</h2>
          <p className="text-3xl font-bold mt-2">{formattedRevenue}</p>
        </div>
      </div>

      {/* Date Filter */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-4 items-end">
        <div>
          <label className="block text-gray-700 mb-1">Start Date</label>
          <input
            type="date"
            name="startDate"
            value={filter.startDate}
            onChange={handleFilterChange}
            className="border p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">End Date</label>
          <input
            type="date"
            name="endDate"
            value={filter.endDate}
            onChange={handleFilterChange}
            className="border p-2 rounded"
          />
        </div>
        <button
          onClick={applyFilter}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Apply Filter
        </button>
      </div>

      {/* Sales Report Table */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Sales Report
        </h2>
        {dashboard.salesReport.length === 0 ? (
          <p className="text-gray-600">No sales yet.</p>
        ) : (
          <table className="w-full table-auto border-collapse border border-gray-300 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-green-500 text-white">
                <th className="border px-4 py-2">Product</th>
                <th className="border px-4 py-2">Quantity Sold</th>
                <th className="border px-4 py-2">Revenue (₹)</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.salesReport.map((item, idx) => (
                <tr
                  key={item.productId}
                  className={idx % 2 === 0 ? "bg-gray-50" : "bg-gray-100"}
                >
                  <td className="border px-4 py-2">{item.productName}</td>
                  <td className="border px-4 py-2">
                    {item.totalQuantitySold || 0}
                  </td>
                  <td className="border px-4 py-2">
                    {Number(item.totalRevenue || 0).toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                      minimumFractionDigits: 2,
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-green-600">
            Revenue per Product
          </h2>
          {dashboard.salesReport.length === 0 ? (
            <p className="text-gray-600">No sales to display chart.</p>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dashboard.salesReport}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="productName" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    Number(value).toLocaleString("en-IN", {
                      style: "currency",
                      currency: "INR",
                    })
                  }
                />
                <Legend />
                <Bar dataKey="totalRevenue" fill="#22c55e" name="Revenue (₹)" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Quantity Sold per Product
          </h2>
          {dashboard.salesReport.length === 0 ? (
            <p className="text-gray-600">No sales to display chart.</p>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dashboard.salesReport}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="productName" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="totalQuantitySold"
                  fill="#3b82f6"
                  name="Quantity Sold"
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

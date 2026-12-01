import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function FaultReports({ setPage }) {
  const handleSubmit = () => {
  toast.success("New Fault Added Successfully!");
};
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const faults = [
    {
      id: "F-101",
      client: "Rahim",
      issue: "Internet Not Working",
      priority: "High",
      status: "Pending",
      date: "2026-06-20",
    },
    {
      id: "F-102",
      client: "Nusrat",
      issue: "Router Offline",
      priority: "Medium",
      status: "Resolved",
      date: "2026-06-19",
    },
    {
      id: "F-103",
      client: "Karim",
      issue: "Slow Network",
      priority: "Low",
      status: "In Progress",
      date: "2026-06-18",
    },
  ];

  const filteredFaults = faults.filter((fault) => {
    const matchesSearch =
      fault.client.toLowerCase().includes(search.toLowerCase()) ||
      fault.issue.toLowerCase().includes(search.toLowerCase()) ||
      fault.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || fault.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || fault.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Fault Reports</h1>

        {/* Add Fault Form */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-4">Add New Fault</h2>

          <div className="grid grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Client Name"
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Issue"
              className="border p-3 rounded-lg"
            />

            <select className="border p-3 rounded-lg">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>

            <button
  onClick={handleSubmit}
  className="bg-blue-600 text-white rounded-lg hover:bg-blue-700"
>
  Submit
</button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <div className="grid grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Search by ID, Client or Issue"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-3 rounded-lg"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border p-3 rounded-lg"
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="border p-3 rounded-lg"
            >
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>
        </div>

        {/* Fault Table */}
        <div className="bg-white p-6 rounded-xl shadow">
          <table className="w-full border">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-3 border">Fault ID</th>
                <th className="p-3 border">Client</th>
                <th className="p-3 border">Issue</th>
                <th className="p-3 border">Priority</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border">Date</th>
                <th className="p-3 border">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredFaults.map((fault) => (
                <tr key={fault.id}>
                  <td className="p-3 border">{fault.id}</td>
                  <td className="p-3 border">{fault.client}</td>
                  <td className="p-3 border">{fault.issue}</td>

                  <td className="p-3 border">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        fault.priority === "High" ||
                        fault.priority === "Critical"
                          ? "bg-red-100 text-red-700"
                          : fault.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {fault.priority}
                    </span>
                  </td>

                  <td className="p-3 border">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        fault.status === "Resolved"
                          ? "bg-green-100 text-green-700"
                          : fault.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {fault.status}
                    </span>
                  </td>

                  <td className="p-3 border">{fault.date}</td>

                  <td className="p-3 border space-x-2">
                    <button className="bg-cyan-500 text-white px-3 py-1 rounded">
                      Edit
                    </button>

                    <button className="bg-red-500 text-white px-3 py-1 rounded">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredFaults.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-4 text-gray-500">
                    No fault reports found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}

export default FaultReports;
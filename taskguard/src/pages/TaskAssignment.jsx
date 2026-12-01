import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function TaskAssignment({ setPage }) {
  const [status, setStatus] = useState("Pending");
  const handleAssign = () => {
  toast.success("Task Assigned Successfully!");
};

  const tasks = [
    {
      id: "T-201",
      fault: "Internet Not Working",
      technician: "Rahim",
      priority: "High",
      dueDate: "2026-06-25",
      status: "Pending",
    },
    {
      id: "T-202",
      fault: "Router Offline",
      technician: "Karim",
      priority: "Medium",
      dueDate: "2026-06-26",
      status: "In Progress",
    },
    {
      id: "T-203",
      fault: "Slow Network",
      technician: "Sakib",
      priority: "Low",
      dueDate: "2026-06-27",
      status: "Completed",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Task Assignment</h1>

        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-4">Assign New Task</h2>

          <div className="grid grid-cols-5 gap-4">
            <select className="border p-3 rounded-lg">
              <option>Select Fault</option>
              <option>Internet Not Working</option>
              <option>Router Offline</option>
              <option>Slow Network</option>
            </select>

            <select className="border p-3 rounded-lg">
              <option>Select Technician</option>
              <option>Rahim</option>
              <option>Karim</option>
              <option>Sakib</option>
            </select>

            <select className="border p-3 rounded-lg">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>

            <input
              type="date"
              className="border p-3 rounded-lg"
            />

            <button
  onClick={handleAssign}
  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
>
  Assign
</button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-4">Task Status</h2>

          <div className="flex gap-4">
            <button
              onClick={() => setStatus("Pending")}
              className={`px-5 py-2 rounded-lg ${
                status === "Pending"
                  ? "bg-yellow-500 text-white"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              Pending
            </button>

            <button
              onClick={() => setStatus("In Progress")}
              className={`px-5 py-2 rounded-lg ${
                status === "In Progress"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              In Progress
            </button>

            <button
              onClick={() => setStatus("Completed")}
              className={`px-5 py-2 rounded-lg ${
                status === "Completed"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Assigned Task List</h2>

          <table className="w-full border">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-3 border">Task ID</th>
                <th className="p-3 border">Fault</th>
                <th className="p-3 border">Technician</th>
                <th className="p-3 border">Priority</th>
                <th className="p-3 border">Due Date</th>
                <th className="p-3 border">Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks
                .filter((task) => task.status === status)
                .map((task) => (
                  <tr key={task.id}>
                    <td className="p-3 border">{task.id}</td>
                    <td className="p-3 border">{task.fault}</td>
                    <td className="p-3 border">{task.technician}</td>
                    <td className="p-3 border">{task.priority}</td>
                    <td className="p-3 border">{task.dueDate}</td>
                    <td className="p-3 border">{task.status}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </main>
      <ToastContainer />
    </div>
  );
}

export default TaskAssignment;
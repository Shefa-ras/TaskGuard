import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Technicians({ setPage }) {
  const techs = [
    {
      name: "Rahim",
      role: "Network Technician",
      status: "Available",
      tasks: 4,
      rating: 4.8,
      performance: 92,
      img: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Karim",
      role: "Fiber Technician",
      status: "Busy",
      tasks: 7,
      rating: 4.5,
      performance: 78,
      img: "https://i.pravatar.cc/150?img=15",
    },
    {
      name: "Sakib",
      role: "Support Technician",
      status: "Available",
      tasks: 2,
      rating: 4.9,
      performance: 96,
      img: "https://i.pravatar.cc/150?img=18",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <Header />

        <h1 className="text-3xl font-bold mb-6">Technicians</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500">Total Technicians</p>
            <h2 className="text-3xl font-bold text-blue-600">3</h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500">Available</p>
            <h2 className="text-3xl font-bold text-green-600">2</h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <p className="text-gray-500">Busy</p>
            <h2 className="text-3xl font-bold text-red-600">1</h2>
          </div>
        </div>

        <input
          type="text"
          placeholder="Search Technician..."
          className="w-full p-3 border rounded-xl mb-6 outline-none focus:border-blue-500"
        />

        <div className="grid grid-cols-3 gap-6">
          {techs.map((tech, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={tech.img}
                  alt={tech.name}
                  className="w-20 h-20 rounded-full border-4 border-cyan-100 shadow"
                />

                <div>
                  <h2 className="text-xl font-bold">{tech.name}</h2>
                  <p className="text-gray-500">{tech.role}</p>
                </div>
              </div>

              <p className="mb-3">
                Status:
                <span
                  className={`ml-2 px-3 py-1 rounded-full text-sm ${
                    tech.status === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {tech.status === "Available" ? "🟢" : "🔴"} {tech.status}
                </span>
              </p>

              <p className="mb-3">Assigned Tasks: {tech.tasks}</p>

              <p className="mb-4 text-yellow-500 font-bold">
                ⭐ {tech.rating}/5
              </p>

              <div>
                <div className="flex justify-between mb-1">
                  <p className="font-semibold">Performance</p>
                  <p>{tech.performance}%</p>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      tech.performance >= 90
                        ? "bg-green-500"
                        : tech.performance >= 75
                        ? "bg-blue-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${tech.performance}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Technicians;
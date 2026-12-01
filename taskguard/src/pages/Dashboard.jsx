import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Dashboard({ setPage }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <Header />

        <h1 className="text-4xl font-bold text-slate-800 mb-8">
          TaskGuard Panel
        </h1>

        <div className="grid grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl shadow">
            <p>Total Faults</p>
            <h3 className="text-3xl font-bold text-blue-600">24</h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p>Pending</p>
            <h3 className="text-3xl font-bold text-yellow-500">8</h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p>Resolved</p>
            <h3 className="text-3xl font-bold text-green-500">12</h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow">
            <p>Technicians</p>
            <h3 className="text-3xl font-bold text-purple-500">6</h3>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-slate-800">
              Recent Activity
            </h2>

            <span className="bg-cyan-100 text-cyan-700 px-4 py-1 rounded-full text-sm font-semibold">
              Live Updates
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-xl">
              <span className="text-2xl">🟢</span>
              <p>Rahim assigned to Internet Not Working</p>
            </div>

            <div className="flex items-center gap-4 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-xl">
              <span className="text-2xl">🟡</span>
              <p>Nusrat marked report as Resolved</p>
            </div>

            <div className="flex items-center gap-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-xl">
              <span className="text-2xl">🔵</span>
              <p>New fault report submitted by Karim</p>
            </div>

            <div className="flex items-center gap-4 bg-red-50 border-l-4 border-red-500 p-4 rounded-xl">
              <span className="text-2xl">🔴</span>
              <p>Router offline in Chattogram</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
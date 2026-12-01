import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Settings({ setPage }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <Header />

        <h1 className="text-3xl font-bold mb-6">
          ⚙️ Settings
        </h1>

        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-xl font-bold mb-4">
            Account Settings
          </h2>

          <input
            type="text"
            placeholder="Admin Name"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="email"
            placeholder="admin@taskguard.com"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Save Changes
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Notification Settings
          </h2>

          <label className="flex items-center gap-3 mb-3">
            <input type="checkbox" defaultChecked />
            Enable Email Notifications
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" defaultChecked />
            Enable Task Alerts
          </label>
        </div>
      </main>
    </div>
  );
}

export default Settings;
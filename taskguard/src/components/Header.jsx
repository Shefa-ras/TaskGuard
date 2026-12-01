import { useState } from "react";
import { toast } from "react-toastify";

function Header() {
  const [openProfile, setOpenProfile] = useState(false);

  const handleLogout = () => {
    toast.info("Logged out successfully!");
  };

  return (
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-xl font-bold text-slate-700">
        TaskGuard Panel
      </h2>

      <div className="flex items-center gap-5">
        <div className="relative text-2xl cursor-pointer">
          🔔
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
            3
          </span>
        </div>

        <div className="relative">
          <div
            onClick={() => setOpenProfile(!openProfile)}
            className="bg-white shadow rounded-2xl px-4 py-2 flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              A
            </div>

            <div>
              <h3 className="font-bold">Admin</h3>
              <p className="text-sm text-gray-500">Profile</p>
            </div>
          </div>

          {openProfile && (
            <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-lg p-4 z-50">
              <p className="font-bold mb-2">Admin User</p>
              <p className="text-sm text-gray-500 mb-4">
                admin@taskguard.com
              </p>

              <button className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded-lg">
                👤 My Profile
              </button>

              <button className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded-lg">
                ⚙️ Settings
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
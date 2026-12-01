import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function Monitoring({ setPage }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <Sidebar setPage={setPage} />

      <main className="flex-1 p-8">
        <Header />

        <h1 className="text-3xl font-bold mb-6">Monitoring</h1>

        <div className="grid grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Total Faults</h2>
            <p className="text-4xl text-blue-600 font-bold">24</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Resolved</h2>
            <p className="text-4xl text-green-600 font-bold">12</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Online Technicians</h2>
            <p className="text-4xl text-purple-600 font-bold">6</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-bold mb-4">Resolution Progress</h2>

          <div className="w-full bg-gray-200 rounded-full h-6">
            <div
              className="bg-blue-600 h-6 rounded-full text-white text-center"
              style={{ width: "65%" }}
            >
              65%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Fault Status Overview</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between">
                  <span>Resolved</span>
                  <span>12</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: "50%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span>Pending</span>
                  <span>8</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-yellow-500 h-3 rounded-full" style={{ width: "33%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span>In Progress</span>
                  <span>4</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: "17%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Technician Performance</h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between">
                  <span>Rahim</span>
                  <span>92%</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: "92%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span>Karim</span>
                  <span>78%</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: "78%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span>Sakib</span>
                  <span>96%</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div className="bg-purple-500 h-3 rounded-full" style={{ width: "96%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Fault Location Map</h2>

          <iframe
            title="Google Map"
            src="https://maps.google.com/maps?q=Chittagong&t=&z=11&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </main>
    </div>
  );
}

export default Monitoring;
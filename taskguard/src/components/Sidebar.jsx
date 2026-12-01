function Sidebar({ setPage }) {
  const menu = [
    { name: "Dashboard", page: "dashboard" },
    { name: "Fault Reports", page: "faults" },
    { name: "Task Assignment", page: "tasks" },
    { name: "Technicians", page: "techs" },
   { name: "Monitoring", page: "monitor" },
  { name: "Settings", page: "settings" },
]
      

  return (
    <aside className="w-64 bg-blue-700 text-white p-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-8">TaskGuard</h1>

      <ul className="space-y-4">
        {menu.map((item) => (
          <li
            key={item.page}
            onClick={() => setPage(item.page)}
            className="cursor-pointer hover:text-yellow-300"
          >
            {item.name}
          </li>
        ))}
      </ul>

      <button
        onClick={() => setPage("home")}
        className="mt-10 w-full bg-red-500 p-2 rounded-lg hover:bg-red-600"
      >
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
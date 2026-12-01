import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FaultReports from "./pages/FaultReports";
import TaskAssignment from "./pages/TaskAssignment";
import Technicians from "./pages/Technicians";
import Monitoring from "./pages/Monitoring";
import Register from "./pages/Register";
import Settings from "./pages/Settings";

function App() {
  const [page, setPage] = useState("home");

  if (page === "home") return <Home setPage={setPage} />;
  if (page === "login") return <Login setPage={setPage} />;
  if (page === "dashboard") return <Dashboard setPage={setPage} />;
  if (page === "faults") return <FaultReports setPage={setPage} />;
  if (page === "tasks") return <TaskAssignment setPage={setPage} />;
if (page === "techs") return <Technicians setPage={setPage} />;
if (page === "monitor") return <Monitoring setPage={setPage} />;
if (page === "register") return <Register setPage={setPage} />;
if (page === "settings") return <Settings setPage={setPage} />;
return <Home setPage={setPage} />;
}

export default App;
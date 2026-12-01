import { useState } from "react";

function Register({ setPage }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordNotMatch =
    confirmPassword && password !== confirmPassword;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#022c5c] via-[#034b8f] to-[#0b6fc2]">
      <div className="w-[450px] backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-cyan-300 mb-6">
          Register
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <select className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white">
          <option className="text-black">Client</option>
          <option className="text-black">Technician</option>
          <option className="text-black">Chief Technician</option>
          <option className="text-black">Admin</option>
        </select>

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-3 mb-3 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        {passwordNotMatch && (
          <p className="text-red-300 mb-3">
            Passwords do not match
          </p>
        )}

        <button
          onClick={() => setPage("login")}
          className="w-full py-3 rounded-xl bg-cyan-400 text-slate-900 font-bold glow-btn"
        >
          Create Account
        </button>

        <p className="text-center text-white mt-5">
          Already have an account?
          <span
            onClick={() => setPage("login")}
            className="text-cyan-300 cursor-pointer ml-2"
          >
            Login
          </span>
        </p>

        <button
          onClick={() => setPage("home")}
          className="w-full mt-4 text-cyan-200 hover:text-white"
        >
          Back To Home
        </button>
      </div>
    </div>
  );
}

export default Register;
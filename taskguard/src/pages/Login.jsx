import { useState } from "react";

function Login({ setPage }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("Demo login successful!");
    setTimeout(() => {
      setPage("dashboard");
    }, 700);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#022c5c] via-[#034b8f] to-[#0b6fc2]">
      <div className="w-[400px] backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-cyan-300 mb-6">
          Login
        </h1>

        {error && (
          <div className="bg-cyan-400/20 text-cyan-200 p-3 rounded-xl mb-4 text-center">
            {error}
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="w-full p-3 mb-3 rounded-xl bg-white/10 border border-cyan-300 text-white placeholder:text-slate-300"
        />

        <label className="text-white flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            onChange={() => setShowPassword(!showPassword)}
          />
          Show Password
        </label>

        <div className="flex justify-between items-center mb-5 text-white text-sm">
          <label className="flex gap-2">
            <input type="checkbox" />
            Remember Me
          </label>

          <span className="text-cyan-300 cursor-pointer">
            Forgot Password?
          </span>
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl bg-cyan-400 text-slate-900 font-bold glow-btn"
        >
          Login
        </button>

        <p className="text-center text-white mt-5">
          Don't have an account?
          <span
            onClick={() => setPage("register")}
            className="text-cyan-300 cursor-pointer ml-2"
          >
            Register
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

export default Login;

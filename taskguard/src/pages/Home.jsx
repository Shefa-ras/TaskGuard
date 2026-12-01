function Home({ setPage }) {
  return (
    <div className="home-bg">
      <div className="hero-glow"></div>
      <div className="stars"></div>

      <nav className="home-navbar">
        <h1 className="home-logo">TaskGuard</h1>

        <div className="home-nav-buttons">
          <button onClick={() => setPage("login")} className="nav-login">
            Log In
          </button>

          <button onClick={() => setPage("register")} className="nav-register">
            Register
          </button>
        </div>
      </nav>

      <section className="home-hero">
        <div className="hero-badge">
          Real-Time Fault Management Platform
        </div>

        <h1 className="welcome-title">Welcome</h1>

        <h2 className="hero-subtitle">
          Fault & Task Management System
        </h2>

        <p className="hero-text">
          Streamline your network fault reporting, task assignment and real-time
          resolution tracking — all in one powerful platform.
        </p>

        <div className="hero-actions">
          <button onClick={() => setPage("login")} className="primary-btn">
            Get Started Free →
          </button>

          <button onClick={() => setPage("login")} className="secondary-btn">
            Sign In
          </button>
        </div>

        <div className="stats-box">
          <div>
            <h3>99.9%</h3>
            <p>Uptime SLA</p>
          </div>

          <div>
            <h3>&lt;2min</h3>
            <p>Alert Response</p>
          </div>

          <div>
            <h3>4 Roles</h3>
            <p>User Access Levels</p>
          </div>

          <div>
            <h3>Live</h3>
            <p>Real-Time Monitoring</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
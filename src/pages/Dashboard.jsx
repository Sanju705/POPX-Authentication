import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
  });
  const [settings, setSettings] = useState({
    notifications: true,
    compactLayout: false,
    emailUpdates: true,
  });

  const [activityLog] = useState([
    {
      message: "POPX noted a new login from your account.",
      time: "2 minutes ago",
    },
    {
      message: "Project status updated: 3 tasks completed.",
      time: "45 minutes ago",
    },
    {
      message: "Profile changes were saved successfully.",
      time: "Today, 09:12 AM",
    },
    {
      message: "Reminder: check your pending tasks this afternoon.",
      time: "Yesterday, 03:30 PM",
    },
  ]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const loggedUser = localStorage.getItem("loggedUser");

    if (!storedUser || !loggedUser) {
      navigate("/login");
      return;
    }

    setUser(storedUser);
    const savedSettings = JSON.parse(
      localStorage.getItem("dashboardSettings") || "null"
    );
    if (savedSettings) {
      setSettings(savedSettings);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  const handleSaveSettings = () => {
    localStorage.setItem("dashboardSettings", JSON.stringify(settings));
    alert("Settings saved successfully.");
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile information updated.");
  };

  return (
    <main className="dashboard">
      <section className="dashboard-header">
        <div>
          <p className="small-label">Logged in as</p>
          <h1>Hi, {user.fullName || "there"} 👋</h1>
          <h1>{user.email}</h1>
          <p className="subtitle">
            Welcome back! Manage your account and see the latest POPX updates.
          </p>
        </div>
        <div className="dashboard-header-actions">
          <button className="button-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>

      <section className="dashboard-grid">
        <article className="dash-card profile-card">
          <div className="card-header">
            <h2>Profile</h2>
            <span>Account details</span>
          </div>
          <div className="profile-details">
            <div>
              <strong>Name</strong>
              <p>{user.fullName || "Not set"}</p>
            </div>
            <div>
              <strong>Email</strong>
              <p>{user.email || "Not set"}</p>
            </div>
            <div>
              <strong>Phone</strong>
              <p>{user.phone || "Not set"}</p>
            </div>
            <div>
              <strong>Company</strong>
              <p>{user.company || "Not set"}</p>
            </div>
          </div>
        </article>

        <article className="dash-card settings-card">
          <div className="card-header">
            <h2>Settings</h2>
            <span>Customize your dashboard</span>
          </div>
          <div className="settings-list">
            <label className="toggle-row">
              <span>Notifications</span>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    notifications: e.target.checked,
                  }))
                }
              />
            </label>
            <label className="toggle-row">
              <span>Compact layout</span>
              <input
                type="checkbox"
                checked={settings.compactLayout}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    compactLayout: e.target.checked,
                  }))
                }
              />
            </label>
            <label className="toggle-row">
              <span>Email updates</span>
              <input
                type="checkbox"
                checked={settings.emailUpdates}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    emailUpdates: e.target.checked,
                  }))
                }
              />
            </label>
            <button className="button-primary" onClick={handleSaveSettings}>
              Save settings
            </button>
          </div>
        </article>
      </section>

      <section className="dashboard-grid dashboard-secondary">
        <article className="dash-card profile-edit-card">
          <div className="card-header">
            <h2>Edit profile</h2>
            <span>Update your information</span>
          </div>
          <form onSubmit={handleSaveProfile} className="profile-form">
            <label>
              Full Name
              <input
                name="fullName"
                value={user.fullName}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                value={user.email}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Phone
              <input
                name="phone"
                value={user.phone}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Company
              <input
                name="company"
                value={user.company}
                onChange={handleProfileChange}
              />
            </label>
            <button type="submit" className="button-primary">
              Save profile
            </button>
          </form>
        </article>

        <article className="dash-card insights-card">
          <div className="card-header">
            <h2>Dashboard insights</h2>
            <span>Useful information at a glance</span>
          </div>
          <ul className="insights-list">
            <li>Keep your profile updated for better recommendations.</li>
            <li>Complete tasks to reduce open project load.</li>
            <li>Enable notifications to stay informed on changes.</li>
            <li>Use the logout button when done for security.</li>
          </ul>
        </article>
      </section>

      <section className="dashboard-grid log-section">
        <article className="dash-card log-card">
          <div className="card-header">
            <h2>POPX Log</h2>
            <span>Recent activity</span>
          </div>
          <div className="log-list">
            {activityLog.map((item, index) => (
              <div key={index} className="log-entry">
                <p>{item.message}</p>
                <time>{item.time}</time>
              </div>
            ))}
          </div>
        </article>
      </section>

      <footer className="dashboard-footer">
        <p>POPX dashboard • Secure workspace for {user.fullName || "your account"}.</p>
        <div className="footer-links">
          <button onClick={() => navigate("/dashboard")}>Help</button>
          <button onClick={() => navigate("/dashboard")}>Privacy</button>
          <button onClick={() => navigate("/dashboard")}>Terms</button>
        </div>
      </footer>
    </main>
  );
}

export default Dashboard;

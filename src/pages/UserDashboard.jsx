
import { useNavigate } from "react-router-dom";

export default function UserDashboard({ user }) {
  const navigate = useNavigate();

  // Handle missing user data
  if (!user) {
    return (
      <div className="user-dashboard">
        <main className="dashboard-content">
          <h1>Welcome to PLANTO 🌱</h1>
          <p>User information is unavailable.</p>

          <button onClick={() => navigate("/login")}>
            Login
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <main className="dashboard-content">
        <h1>Welcome to Your Garden 🌱</h1>

        <p>
          Hello {user.username || "Gardener"}!
          Your green journey starts here.
        </p>

        <div className="dashboard-card">
          <h3>My Account</h3>

          <p>
            <strong>Username:</strong>{" "}
            {user.username || "Not available"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {user.email || "Not available"}
          </p>

          <p>
            <strong>Role:</strong>{" "}
            {user.role || "User"}
          </p>
        </div>

        <div className="dashboard-card">
          <h3>Explore PLANTO</h3>

          <p>
            Discover beautiful plants and gardening
            essentials for your space.
          </p>

          <button onClick={() => navigate("/")}>
            Explore Products
          </button>
        </div>
      </main>
    </div>
  );
}

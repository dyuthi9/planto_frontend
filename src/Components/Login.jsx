
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function Login({ onLogin }) {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setBusy(true);

    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid username or password");
        return;
      }

      onLogin(data);

      // Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError("Unable to connect to the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="pl-auth">

      <form className="pl-form" onSubmit={handleSubmit}>

        <h1>Welcome back</h1>
        <p>Log in to your greenhouse.</p>

        <label htmlFor="username">Username</label>

        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {error && (
          <p role="alert" className="pl-error">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy}>
          {busy ? "Logging in..." : "Log in"}
        </button>

        <button
          type="button"
          className="pl-switch"
          onClick={() => navigate("/register")}
        >
          New here? Create an account
        </button>

      </form>
    </main>
  );
}

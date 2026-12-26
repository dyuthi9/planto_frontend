
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const empty = {
  username: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirm: ""
};

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setBusy(true);

    try {
      const response = await fetch(
        `${API_URL}/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: form.username.trim(),
            email: form.email.trim(),
            phoneNumber: form.phoneNumber.trim() || null,
            password: form.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      setForm(empty);

      // Registration successful
      navigate("/login");

    } catch (err) {
      setError("Cannot connect to server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="pl-auth">

      <form className="pl-form" onSubmit={handleSubmit}>

        <h1>Join PLANTO</h1>
        <p>Create your account.</p>

        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          value={form.username}
          onChange={update}
          autoComplete="username"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          autoComplete="email"
          required
        />

        <label htmlFor="phoneNumber">Phone</label>
        <input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          placeholder="9876543210"
          value={form.phoneNumber}
          onChange={update}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          minLength={8}
          maxLength={72}
          value={form.password}
          onChange={update}
          autoComplete="new-password"
          required
        />

        <label htmlFor="confirm">Confirm Password</label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          value={form.confirm}
          onChange={update}
          autoComplete="new-password"
          required
        />

        {error && (
          <p role="alert" className="pl-error">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy}>
          {busy ? "Creating account..." : "Sign up"}
        </button>

        <button
          type="button"
          className="pl-switch"
          onClick={() => navigate("/login")}
        >
          Already have an account? Log in
        </button>

      </form>
    </main>
  );
}

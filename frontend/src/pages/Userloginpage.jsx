import { useState } from "react";
import { loginUser, getCurrentUser } from "../network/authapi";
import Dashboard from "./Dashboard";

function Userloginpage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [dashboard, setDashboard] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const userLogin = { email, password };

    try {
      await loginUser(userLogin);
      const userData = await getCurrentUser();
      setCurrentUser(userData);
      setSuccess("Logged in successfully");
      setEmail("");
      setPassword("");
      setDashboard(true);
    } catch (err) {
      console.error("Login failed:", err);
      if (err.response) {
        if (err.response.data.detail) {
          setError(err.response.data.detail);
        } else {
          setError("Something went wrong, please try again");
        }
      } else {
        setError("Unable to connect to backend");
      }
    }
  }

  if (dashboard) {
    return <Dashboard currentuser={currentUser} />;
  }

  let message = null;
  if (success) {
    message = <p className="sucess">{success}</p>; 
  } else if (error) {
    message = <p className="error">{error}</p>;
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className="label">Password</label>
        <input
          className="input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="button" type="submit">
          Login
        </button>
      </form>
      {message}
    </div>
  );
}

export default Userloginpage;

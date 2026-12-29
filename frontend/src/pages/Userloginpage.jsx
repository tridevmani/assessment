import { useState } from "react";
import { loginUser, getCurrentUser } from "../network/authapi";
import { useNavigate } from 'react-router-dom';
function Userloginpage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const userLogin = { 
      email: email,
      password: password};

    try {
      await loginUser(userLogin);
      const userData = await getCurrentUser();
      setCurrentUser(userData);
      setSuccess("Logged in successfully");
      setEmail("");
      setPassword("");
      navigate("/dashboard", { state: { currentUser: userData } });
    } catch (error) {
      if (error.response) {
        if (error.response.data.detail) {
          setError(error.response.data.detail);
        } else {
          setError("Something went wrong, please try again");
        }
      } else {
        setError("Unable to connect to backend");

      }
    }
  }

  let message = null;
  if (success) {
    message = <p className="success">{success}</p>; 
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

















































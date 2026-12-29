import { useState, useEffect } from 'react';
import { logoutUser, getCurrentUser } from '../network/authapi';
import { useNavigate, useLocation } from 'react-router-dom';

function Dashboard() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentuser, setCurrentuser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.user) {
      setCurrentuser(location.state.user);
    } else {
      async function fetchUser() {
        try {
          const userData = await getCurrentUser();
          setCurrentuser(userData);
        } catch (error) {
          console.log("Failed to fetch user:");
          navigate("/");
        }
      }
      fetchUser();
    }
  }, [location.state, navigate]);

  async function handleLogout() {
    setLoggingOut(true);
    setError("");
    setSuccess("");

    try {
      await logoutUser();
      setSuccess("Logged out successfully");
      setCurrentuser(null);
      navigate("/");
    } catch (error) {
      setError("Logout failed");
    } finally {
      setLoggingOut(false);
    }
  }

  if (!currentuser) {
    return <p>not authenticated</p>;
  }

  let message = null;
  if (success) {
    message = <p className="success">{success}</p>;
  } else if (error) {
    message = <p className="error">{error}</p>;
  }

  return (
    <div className="dashboard">
      <h2>Welcome user {currentuser.full_name}</h2>

      <button
        className="btn1"
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
      >
        logout
      </button>

      <button
        className="btn"
        type="button"
        onClick={() => navigate("/createticket")}
      >
        Create Ticket
      </button>

      <button
        className="btn"
        type="button"
        onClick={() => navigate("/view-tickets")}
      >
        View My Tickets
      </button>

      {message}
    </div>
  );
}

export default Dashboard;

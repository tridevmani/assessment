import { useState } from 'react';
import { logoutUser } from '../network/authapi';
import Userregpage from './Userregpage';
import Createticketspage from './Createticketspage';

function Dashboard({ currentuser }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [createticket, setCreateticket] = useState(false);

  function ticketpage() {
    setCreateticket(true);
  }

  if (createticket) {
    return <Createticketspage />;
  }

  async function handleLogout() {
    setError("");
    setSuccess("");

    try {
      await logoutUser();
      setSuccess("Logged out successfully");
      setIsLoggedOut(true);
    } catch (err) {
      if (err.response) {
        if (err.response.data.detail) {
          setError(err.response.data.detail);
        } else {
          setError("Something went wrong, please check");
        }
      } else {
        setError("Unable to connect to backend");
      }
    }
  }

  if (isLoggedOut) {
    return <Userregpage />;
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
      <button className="button" type="button" onClick={handleLogout}>
        Logout
      </button>
      <button className="button" type="button" onClick={ticketpage}>
        Create_ticket
      </button>
      {message}
    </div>
  );
}

export default Dashboard;

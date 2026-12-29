import { useState } from 'react';
import { logoutUser } from '../network/authapi';
import { useNavigate } from 'react-router-dom';
import { createtickets} from '../network/ticketsApi';

function Createticketspage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handlecreatetickets(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const ticket_data = {
      title: title,
      description: description,
      priority: priority,
    };

    try {
      await createtickets(ticket_data);
      setSuccess("Ticket is created Successfully!");
      setTitle("");
      setDescription("");
      setPriority("");
    } catch (error) {
      if (error.response) {
        if (error.response.status === 422) {
          setError("Please enter valid ticket details.");
        } else if (error.response.data.detail) {
          setError(error.response.data.detail);
        } else {
          setError("Something went wrong. Please try again.");
        }
      } else {
        setError("Unable to connect to backend.");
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
    <>
       <button className="btn1" type="button" onClick={() => navigate("/")}>
          Logout
        </button>
        <button className="btn1" type="button" onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>

      <div className="Ticket-container">
        <h2>Create Ticket</h2>

        <form onSubmit={handlecreatetickets}>
          <label className="label">Title</label>
          <textarea
            className="input"
            placeholder="Enter the title of the ticket"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            rows="3"
          />

          <label className="label">Description</label>
          <textarea
            className="input"
            placeholder="Enter the description of the ticket"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="10"
          />

          <label className="label">Priority</label>
          <select
            className="input"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="">Select Priority</option>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>

          <button className="button" type="submit">
            Submit
          </button>
        </form>

        {message}
      </div>
    </>
  );
}

export default Createticketspage;

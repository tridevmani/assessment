import { useState } from 'react';
import { updateticketstatus } from '../network/ticketsApi';
import { useNavigate } from 'react-router-dom';

function Updateticketstatus() {
  const [ticket_id, setTicket_id] = useState("");
  const [new_status, setNew_status] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  
  const navigate = useNavigate();

  async function handleupdatetickets(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const ticket_update = {
      ticket_id: ticket_id,
      new_status: new_status,
    };

    try {
      const response = await updateticketstatus(ticket_update);
      setSuccess("Ticket is updated Successfully!");
      setTicket_id("");
      setNew_status("");
    } catch (error) {
      if (error.response) {
        if (error.response.status === 403 || error.response.status === 404) {
          setError("Please enter valid ticket id.");
        } else if (error.response.data?.detail) {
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
      <h2>Update ticket status here!!</h2>
      {message}
      <form onSubmit={handleupdatetickets}>
        <input
          type="text"
          placeholder="Ticket ID"
          value={ticket_id}
          onChange={(e) => setTicket_id(e.target.value)}
          required
        />
        <select
          value={new_status}
          onChange={(e) => setNew_status(e.target.value)}
          required
        >
          <option value="">Select Status</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="CLOSED">CLOSED</option>
        </select>
        <button type="submit">Update Status</button>
      </form>
    </>
  );
}

export default Updateticketstatus;

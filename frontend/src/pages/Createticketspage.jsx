import { useState } from 'react';
import { createtickets } from '../network/authapi';

function Createticketspage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handlecreatetickets(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const ticket_data = {
      title: title,
      description: description,
      priority: priority
    };

    try {
      const response = await createtickets(ticket_data);
      setSuccess("Ticket is created Sucessfully!");
      setTitle("");
      setDescription("");
      setPriority("");
    } catch (err) {
      if (err.response) {
        if (err.response.data.detail) {
          setError(err.response.data.detail);
        } else {
          setError("something went wrong, please tryagain");
        }
      } else {
        setError("unable to create the ticket");
      }
    }
  }

  let message = null;

  if (success) {
    message = <p className="success">{success}</p>;
  } else if (error) {
    message = <p className="error">{error}</p>;
  } else {
    message = null;
  }

  return (
    <div className="Ticket-container">
      <h2>create Ticket</h2>

      <form onSubmit={handlecreatetickets}>
        <label className="label">Title</label>
        <input
          className="input"
          type="text"
          placeholder="Enter the title of the ticket"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="label"> description</label>
        <input
          className="input"
          type="text"
          placeholder="Enter the description  of the ticket"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label className="label">priority</label>
        <input
          className="input"
          type="text"
          placeholder="Enter the priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        />

        <button className="button" type="submit">
          submit
        </button>
      </form>

      {message}
    </div>
  );
}

export default Createticketspage;

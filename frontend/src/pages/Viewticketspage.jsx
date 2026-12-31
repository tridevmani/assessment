import { useState, useEffect } from 'react';
import { getTickets } from '../network/ticketsApi';
import '../Viewtickets.css';
import { useNavigate } from 'react-router-dom';

function Viewticketspage() {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");
  const [filterRecords, setFilterRecords] = useState([]);
  const [status, setStatus] = useState("ALL");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchtickets() {
      try {
        const response = await getTickets();
        setTickets(response);
        setFilterRecords(response);
      } catch (error) {
        if (error.response) {
          if (error.response.status === 401) {
            setError("Please login again. You are not authenticated.");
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
    fetchtickets();
  }, []);

  const filterFunction = (e) => {
    const searchValue = e.target.value.toLowerCase();
    setSearch(searchValue);

    const filteredData = tickets.filter((d) => {
      const Search =
        d.description.toLowerCase().includes(searchValue) ||
        d.title.toLowerCase().includes(searchValue) ||
        d.priority.toLowerCase().includes(searchValue);

      const selectStatus = status === "ALL" || d.status === status;

      if (selectStatus) {
        if (Search) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    });
    setFilterRecords(filteredData);
  };

  const handleStatusChange = (e) => {
    const selectStatus = e.target.value;
    setStatus(selectStatus);

    const filteredData = tickets.filter((d) => {
      const Search =
        d.description.toLowerCase().includes(search) ||
        d.title.toLowerCase().includes(search) ||
        d.priority.toLowerCase().includes(search);

      const matchesStatus = selectStatus === "ALL" || d.status === selectStatus;

      if (matchesStatus && Search) {
  return true;
} else {
  return false;
}
    });
    setFilterRecords(filteredData);
  };

  let message = null;
  if (error) {
    message = <p className="error">{error}</p>;
  } else {
    message = null;
  }

  return (
    <>
      <button className="btn1" type="button" onClick={() => navigate("/")}>
        Logout
      </button>
      <button className="btn1" type="button" onClick={() => navigate("/dashboard")}>
        Dashboard
      </button>

      <div>
        <input
          type="text"
          placeholder="search"
          value={search}
          onChange={filterFunction}
        />
      </div>

      <div className="Filter-container">
        <label className="label">status</label>
        <select
          className="input1"
          value={status}
          onChange={handleStatusChange}
        >
          <option value="ALL">Select status</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="RESOLVED">RESOLVED</option>
        </select>
        <button className="button" type="button">
          Submit
        </button>
      </div>

      <div className="Ticket-container">
        <h2>My Tickets</h2>
        {message}
        {!error && tickets.length === 0 && <p>No tickets found.</p>}

        {filterRecords.map((ticket) => (
          <div className="ticket-card" key={ticket.id}>
            <button
              className="btn1"
              type="button"
              onClick={() => navigate("/update-status")}
            >
              Update_ticketstatus
            </button>
            <h3>Ticket Details</h3>
            <p> ID: {ticket.id} </p>
            <p> Title: {ticket.title} </p>
            <p> Description: {ticket.description} </p>
            <p> Priority: {ticket.priority} </p>
            <p> Status: {ticket.status} </p>
            <p> Created At: {ticket.created_at} </p>
            <p> Updated At: {ticket.updated_at} </p>
            <p> Created By: {ticket.created_by} </p>
            <p> Created By Name: {ticket.created_by_name} </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Viewticketspage;

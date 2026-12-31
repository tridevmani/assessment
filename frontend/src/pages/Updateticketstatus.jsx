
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

        try {

            const response = await updateticketstatus(ticket_id,new_status);

            setSuccess("Ticket is updated Successfully!");

            setTicket_id("");
            setNew_status("");

        } catch (error) {

            if (error.response) {

                if (error.response.status === 403) {
                    setError("You are not authorized to update this ticket.");
                }

                else if (error.response.status === 404) {
                    setError("Ticket not found. Please enter a valid ticket ID.");
                }

                else if (error.response.data?.detail) {
                    setError(error.response.data.detail);
                }

                else {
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
    }

    else if (error) {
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

        <div className="Ticket-updatecontainer">
            <h2>Update ticket status here!!</h2>

            {message}

            <form onSubmit={handleupdatetickets}>
                <label className="label"></label>
                <input
                    className="input"
                    type="text"
                    placeholder="Ticket ID"
                    value={ticket_id}
                    onChange={(e) => setTicket_id(e.target.value)}
                    required
                />
                <label className="label"></label>
                <select
                    className="input"
                    value={new_status}
                    onChange={(e) => setNew_status(e.target.value)}
                    required
                >

                    <option value="">Select Status</option>
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>

                </select>

                <button className="button" type="submit">
                    Update Status
                </button>

            </form>
        </div>
    </>
    );
}

export default Updateticketstatus;

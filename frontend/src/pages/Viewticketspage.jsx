import { useState, useEffect } from 'react';
import { getTickets } from '../network/ticketsApi'
import '../Viewtickets.css';
import { useNavigate } from 'react-router-dom';
function Viewticketspage() {

    const [tickets, setTickets] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    useEffect(() => {

        async function fetchtickets() {

            try {

                const response = await getTickets();

                setTickets(response);

            }

            catch (error) {

                if (error.response) {

                    if (error.response.status === 401) {

                        setError("Please login again. You are not authenticated.");

                    }

                    else if (error.response.data.detail) {

                        setError(error.response.data.detail);

                    }

                    else {

                        setError("Something went wrong. Please try again.");

                    }

                }

                else {

                    setError("Unable to connect to backend.");

                }

            }

            finally {

                setLoading(false);

            }

        }

        fetchtickets();

    }, []); 

    let message = null;

    if (error) {

        message = <p className="error">{error}</p>;

    }

    else {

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
    

        <div className="Ticket-container">

            <h2>My Tickets</h2>

            {message}


            {!error && tickets.length === 0 && (

                <p>No tickets found.</p>

            )}


            {tickets.map((ticket) => (
                

                <div className="ticket-card" key={ticket.id}>
                    <button className="btn1" type="button"
                    onClick={() => navigate("/update-status")}>
                     Update_ticketstatus
                      </button>

                    <h3>Ticket Details</h3>

                    <p>
                        ID: {ticket.id}
                    </p>


                    <p>
                        Title: {ticket.title}
                    </p>

                    <p>
                        Description: {ticket.description}
                    </p>

                    <p>
                        Priority: {ticket.priority}
                    </p>

                    <p>
                        Status: {ticket.status}
                    </p>

                    <p>
                        Created At: {ticket.created_at}
                    </p>

                    <p>
                        Updated At: {ticket.updated_at}
                    </p>

                    <p>
                        Created By: {ticket.created_by}
                    </p>

                    <p>
                        Created By Name: {ticket.created_by_name}
                    </p>

                </div>

            ))}

        </div>
    </>
    );

}

export default Viewticketspage;




































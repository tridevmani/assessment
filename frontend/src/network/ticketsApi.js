import api from './httpclient';


export async function createtickets(ticket_data) {
    const response = await api.post('/api/v1/auth/tickets', ticket_data);
    return response.data;
}

export async function getTickets() {

    const response = await api.get(
        '/api/v1/auth/tickets'
    );

    return response.data;
}

export async function updateticketstatus(ticket_id, new_status) {
  const response = await api.patch(
    `/api/v1/auth/${ticket_id}/status`,
    { status: new_status } 
  );
  return response.data;
}





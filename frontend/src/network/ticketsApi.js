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


export async function updateticketstatus(updateticket_status) {
  const response = await api.patch(
    `/api/v1/auth/tickets/${ticket_id}/status`,
    updateticket_status
  );
  return response.data;
}


import api from './httpclient';

export async function registerUser(userData) {

    const response = await api.post(
        '/api/v1/auth/register/',
        userData
    );

    return response.data;
}


export async function loginUser(userLogin) {

    const response = await api.post(
        '/api/v1/auth/login',
        userLogin
    );

    return response.data;
}


export async function getCurrentUser() {

    const response = await api.get(
        '/api/v1/auth/me'
    );

    return response.data;
}


export async function logoutUser() {

    const response = await api.post(
        '/api/v1/auth/logout'
    );

    return response.data;
}

export async function createtickets(ticket_data) {
    const response = await api.post('/api/v1/tickets', ticket_data);
    return response.data;
}



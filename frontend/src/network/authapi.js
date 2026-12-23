
import api from './httpclient';

export async function registerUser(userData) {

    const response = await api.post('/api/v1/auth/register', userData);

    return response.data;
}

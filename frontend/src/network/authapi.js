
import api from './httpclient';

export async function registerUser(userData) {

    const response = await api.post('/api/v1/auth/register/', userData);

    return response.data;
}

export async function loginUser(userLogin)
{
    const response = await api.post('/api/v1/auth/login', userLogin);

    return response.data;
}

export async function displayusers()
{
    const response = await api.get('api/v1/auth/users')

    return response.data;
}



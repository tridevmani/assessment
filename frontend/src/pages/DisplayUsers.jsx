import { useState } from 'react';
import { displayusers } from '../network/authapi';

const DisplayUsers()
{
    const [users, setUsers] = useState([]);

    const response = await displayusers(setUsers(response.data));

useEffect(() => {
    DisplayUsers();
},[]);
}

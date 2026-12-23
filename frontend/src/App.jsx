import { useState, useEffect } from 'react';
import api from './network/httpclient';
import Userregpage from './pages/Userregpage';

function App() {
  const [backend, setBackend] = useState(" ");

  useEffect(() => {
    function connectBackend() {
      api.get('/')
        .then((response) => {
          setBackend(response.data.message);
        })
        .catch((error) => {
          console.log("Error:", error.message);
        });
    }

    connectBackend();
  }, []);

  return (
    <>
      <h3>{backend}</h3>
      <Userregpage/>
    </>
  );
}

export default App;

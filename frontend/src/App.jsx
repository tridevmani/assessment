import { useState, useEffect } from 'react';
import api from './network/httpclient';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Userregpage from './pages/Userregpage';
import Dashboard from './pages/Dashboard';
import Createticketspage from './pages/Createticketspage';
import Userloginpage from './pages/Userloginpage';
import Viewticketspage from './pages/Viewticketspage';
import Updateticketstatus from './pages/Updateticketstatus';

function App() {
  const [backend, setBackend] = useState("");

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
    <div className="App">
      <h3>{backend}</h3>
      <Router>
        <div>
          <Routes>
            <Route path="/" element={<Userregpage />} />
            <Route path="/createticket" element={<Createticketspage />} />
            <Route path="/login" element={<Userloginpage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/view-tickets" element={<Viewticketspage/>}/>
            <Route path="/update-status" element = {<Updateticketstatus/>}/>
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;

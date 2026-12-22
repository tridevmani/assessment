import { useState, useEffect } from 'react'
function App() {
  const [count, setCount] = useState(0);
  const [backend,setbackend] = useState("");
  useEffect(() => {

        fetch("http://127.0.0.1:8000/")
            .then((response) => response.json())
            .then((data) => {
                setbackend(data.backend);
            })
            .catch((error) => {
                console.log("error:", error);
            });

    }, []);

  return (
    <>
    <h3> WELOCME TO VENDOR TICKET MANAGMENT SYSTEM</h3>
    <h3> {backend} </h3>
      </>
  );
}
export default App;

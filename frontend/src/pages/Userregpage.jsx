
import { useState } from 'react';
import { registerUser } from '../network/authapi';
import Userloginpage from './Userloginpage';
function Userregpage() {
 
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [login,setLogin] = useState(false);

    function loginpage()
    {
        setLogin(true);
    };

    if (login) {
        return <Userloginpage/>;
    }

    async function handleRegister(e) {

        e.preventDefault();

        setSuccess("");
        setError("");

        const userData = {
            full_name: fullName,
            email: email,
            password: password
        };

        try {

            const response = await registerUser(userData);

            console.log("Registration successful:", response);

            setSuccess("User registered successfully!");

            setFullName("");
            setEmail("");
            setPassword("");

        }
        catch (error) {

            console.log("Registration failed:", error);

            if (error.response) {
                if(error.response.status === 422)
                {
                    setError("please enter valid details , full_name should contain atleast 2 letters && password should contain  miniumn 8 letters")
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
    }

    let message = null;

    if (success) {

        message = <p className="success">{success}</p>;

    }
    else if (error) {

        message = <p className="error">{error}</p>;

    }
    else {

        message = null;

    }

    return (
        <div className="register-container">

            <h2>Register User</h2>

            <form onSubmit={handleRegister}>

                <label className="label">Full Name</label>

                <input
                    className="input"
                    type="text"
                    placeholder="Enter full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    
                />

                <label className="label">Email</label>

                <input
                    className="input"
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    
                />

                <label className="label">Password</label>

                <input
                    className="input"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    
                />

                <button className="button" type="submit">
                    Register
                </button>

                <button className="button" type="button" onClick={loginpage}>
                    Login
                </button>
            </form>

            {message}

        </div>
    );
}

export default Userregpage;
/* 

function Userregpage() {

    const [full_name, setFull_name] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (full_name === "" || email === "" || password === "") {

            setError("Please enter all fields");
            setSubmitted(false);

        } else {

            setError("");
            setSubmitted(true);

            console.log(`${full_name} successfully registered`);
        }
    };

    let statusMessage;

    if (error) {

        statusMessage = <p className="error">{error}</p>;

    } else if (submitted) {

        statusMessage = (
            <p className="success">
                {full_name} successfully registered!
            </p>
        );

    } else {

        statusMessage = null;
    }

    return (
        <>
            <h2>Register User</h2>

            <form onSubmit={handleSubmit}>

                <label className="label">Name</label>

                <input
                    className="input"
                    type="text"
                    value={full_name}
                    onChange={(e) => {
                        setFull_name(e.target.value);
                        setError("");
                        setSubmitted(false);
                    }}
                    placeholder="Enter your name"
                />

                <label className="label">Email</label>

                <input
                    className="input"
                    type="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                        setSubmitted(false);
                    }}
                    placeholder="Enter your email"
                />

                <label className="label">Password</label>

                <input
                    className="input"
                    type="password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                        setSubmitted(false);
                    }}
                    placeholder="Enter your password"
                />

                <button className="btn" type="submit">
                    Register
                </button>

            </form>

            {statusMessage}

        </>
    );
}

*/


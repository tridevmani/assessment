import { useState } from 'react';
import { registerUser } from '../network/authapi';

function Userregpage() {

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleRegister() {

        const userData = {
            full_name: fullName,
            email: email,
            password: password
        };

        try {

            const response = await registerUser(userData);

            console.log("Registration successful:", response);

        }
        catch (error) {

            console.log("Registration failed:", error);

            if (error.response) {
                console.log("Backend error:", error.response.data);
                console.log("Status:", error.response.status);
            }
            else {
                console.log("Error:", error.message);
            }

        }
    }

    return (
        <div>
            <h2>Register User</h2>

            <input
                type="text"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleRegister}>
                Register
            </button>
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




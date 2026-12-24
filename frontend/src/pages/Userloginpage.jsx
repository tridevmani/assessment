import { useState } from "react";
import { loginUser} from '../network/authapi';

function Userloginpage()
{
    const [email, setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error, setError] = useState("");
    const [sucess, setSucess] = useState("");

    async function handlelogin(e)
    {
        e.preventDefault();
        setError("");
        setSucess("");

        const userLogin = {
            email: email,
            password: password
        };

        try{
            const response = await loginUser(userLogin);
            setSucess("Loggined Sucessfully");
            console.log("User Logined sucessfully");
            setEmail("");
            setPassword("");

        }
        catch (error)
        {
            console.log("Loggined falied");

            if (error.response)
            {
                
            

            if (error.response.data.detail)
            {
                
                    setError(error.response.data.detail);
                }

                else
                {
                    setError("Something went wrong , please try agian");
                }
            }
            

            else
            {
                setError("unable to connect backend");
            }
        }

    }

    let message = null;

    if (sucess)
    {
        message = <p className = "sucess"> {sucess} </p>;

    }


    else if (error)
    {
        message = <p className = "error"> {error} </p>;
    }

    else
    {
        message = null;
    }

    return (

        <>
        <div className="login-container"> 
            
            <h2> Login </h2>

            <form onSubmit= {handlelogin}>

            <label className ="label"> email</label>
            <input 
                className="input"
                type= "email"
                placeholder="Enter email"
                value={email}
                onChange={ (e) => setEmail(e.target.value)}
                />
            <label className = "label"> password </label>
            <input 
                className = "input"
                type= "password"
                placeholder = "Enter password"
                value= {password}
                onChange={(e) => setPassword(e.target.value)}
                />
            <button className="button"
                    type="submit">
                        login
                    </button>

            </form>
            
            {message}           
            
             </div>
        </>
    );

}

export default Userloginpage;
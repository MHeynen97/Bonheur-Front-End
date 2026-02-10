import './SignInPage.css';
import {useContext, useState} from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import axios from "axios";

const url = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/login';

function SignInPage() {
    const {login} = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        try{
            const response = await axios.post(url,
            {
                    email: email,
                    password: password,
                },{
                    headers:{
                    "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc"
                    }
                });
            login(response.data);
            console.log(response)
        }
        catch(error){
            console.error(error);
        }
        //login();
    }
    return (
        <div className="SignInPage">
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="email">email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="password">password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </p>
                <button type="submit">Sign In</button>
            </form>
        </div>
    );
}

export default SignInPage;
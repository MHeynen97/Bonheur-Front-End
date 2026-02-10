import './SignInPage.css';
import {useContext} from "react";
import { AuthContext } from "../../context/AuthContext.jsx";
import axios from "axios";

const url = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/login';

function SignInPage() {
    const {login} = useContext(AuthContext);

    async function handleSubmit(e) {
        e.preventDefault();

        try{
            const response = await axios.post(url,
            {
                    password: "",
                    email: ""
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
                    <input>
                    </input>
                    <label htmlFor="password">password</label>
                    <input></input>
                </p>
                <button type="submit">Sign In</button>
            </form>
        </div>
    );
}

export default SignInPage;
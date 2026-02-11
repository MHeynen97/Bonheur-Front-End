import './SignInPage.css';
import {useContext, useState} from "react";
import {AuthContext} from "../../context/AuthContext.jsx";
import axios from "axios";

const url = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/login';

function SignInPage() {
    const {login} = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await axios.post(url,
                {
                    email: email,
                    password: password,
                }, {
                    headers: {
                        "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc"
                    }
                });
            login(response.data);
            console.log(response)
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="signin-page">
            <section className="contact-section nieuwsbrief signin-card">
                <h2 className="contact-heading">Inloggen</h2>

                <form className="nieuwsbrief-form" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="wachtwoord"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Sign in</button>
                </form>
            </section>
        </div>
    );

}

export default SignInPage;
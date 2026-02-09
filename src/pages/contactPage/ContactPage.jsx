import './ContactPage.css';
import SocialsComponent from "../../components/socialsComponent/SocialsComponent.jsx";
import { useState } from "react";
import axios from "axios";

function ContactPage() {
    const [naam, setNaam] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        const url =
            'https://novi-backend-api-wgsgz.ondigitalocean.app/api/nieuwsbrief';

        try {
            await axios.post(
                url,
                {
                    naam: naam,
                    email: email,
                },
                {
                    headers: {
                        "novi-education-project-id":
                            "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                    },
                }
            );
            setEmail('');
            setNaam('');
            setMessage('Het is gelukt. Je bent aangemeld voor de email');
        } catch (error) {
            console.log(error);
            setError("Aanmelden niet gelukt.");
        }
    }

    return (
        <div className="contact-page">

            {/* BOVEN */}
            <section className="contact-section">
                <h2 className="contact-heading">Openingstijden</h2>
                <table className="contact-table">
                    <tbody>
                    <tr>
                        <th scope="row">Dinsdag t/m Zaterdag</th>
                        <td>09:30 – 17:30 uur</td>
                    </tr>
                    </tbody>
                </table>
            </section>

            <section className="contact-section">
                <h2 className="contact-heading">Winkeladres</h2>
                <ul className="contact-list">
                    <li>Woldpromenade 20</li>
                    <li>8331 JG Steenwijk</li>
                </ul>
            </section>

            <div className="contact-row">
                <section className="contact-section contact-col">
                    <h2 className="contact-heading">Contact</h2>
                    <ul className="contact-list">
                        <li>Telefoon: 0521‑519189</li>
                        <li>Email: willemijn@willemijnbonheur.nl</li>
                    </ul>
                    <section className="contact-section contact-socials">
                        <SocialsComponent />
                    </section>
                </section>
                <section className="contact-section nieuwsbrief contact-col">
                    <h2 className="contact-heading">Meld je aan voor de nieuwsbrief</h2>
                    <form className="nieuwsbrief-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="naam"
                            value={naam}
                            onChange={(e) => setNaam(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            id="email-field"
                            placeholder="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit">Aanmelden</button>
                    </form>
                    {error && <p className="error">{error}</p>}
                    {message && <p className="message">{message}</p>}
                </section>
            </div>
        </div>
    );
}

export default ContactPage;
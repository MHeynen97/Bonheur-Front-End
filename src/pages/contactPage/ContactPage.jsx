import './ContactPage.css';
import SocialsComponent from "../../components/socialsComponent/SocialsComponent.jsx";
import {useState} from "react";
import {subscribeToNewsletter} from "../../helper/subscribeToNewsletter.js";
import {checkExistingEmails} from "../../helper/checkExistingEmails.js";

function ContactPage() {
    const [naam, setNaam] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        let check = await checkExistingEmails(email);
        if (check) {
            try {
                await subscribeToNewsletter(naam, email);
                setEmail('');
                setNaam('');
                setMessage('Het is gelukt. Je bent aangemeld voor de nieuwsbrief');
            } catch (error) {
                console.log(error);
                setError("Aanmelden niet gelukt.");
            }
        }
        else{
            setError('Je bent al aangemeld voor de nieuwsbrief');
        }
    }

    return (
        <div className="contact-page">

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
                        <SocialsComponent/>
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
                    <div className="nieuwsbrief-status-container">
                        {error && <p className="error">{error}</p>}
                        {message && <p className="message">{message}</p>}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default ContactPage;
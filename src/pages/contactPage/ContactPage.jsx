import './ContactPage.css'
import SocialsComponent from "../../components/socialsComponent/SocialsComponent.jsx";

function ContactPage() {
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
            <section className="contact-section">
                <h2 className="contact-heading">Contact</h2>

                <ul className="contact-list">
                    <li>Telefoon: 0521‑519189</li>
                    <li>Email: willemijn@willemijnbonheur.nl</li>
                </ul>
            </section>
            <section className="contact-section contact-socials">
                <SocialsComponent />
            </section>
        </div>
    );
}

export default ContactPage;
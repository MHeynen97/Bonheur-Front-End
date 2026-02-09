import SocialsComponent from "../../components/socialsComponent/SocialsComponent.jsx";

function ContactPage() {

    return (
        <>
            <h1>Contact Us</h1>
            <div className="contact-page">
                <p>
                    <table>
                        <caption>
                            <h2>Openingstijden</h2>
                        </caption>
                        <tbody>
                        <th scope="row">Dinsdag t/m Zaterdag</th>
                        <td>09:30-17:30 uur</td>
                        </tbody>
                    </table>

                </p>
                <div>
                    <SocialsComponent/>
                </div>
            </div>
        </>
    )
}

export default ContactPage;
import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

export async function checkExistingEmails(email) {
    const url = `${BASE_URL}/nieuwsbrief?email=${email}`;

    try {
        const response = await axios.get(
            url,
            {
                headers: {
                    "novi-education-project-id": import.meta.env.VITE_APP_API_PERSONAL_ID,
                },
            }
        );
        // indien niet gevonden dan false
        if (response.status === 404) {
            return false;
        }

        // indien wel gevonden true
        return true;
    }
    catch (error) {
        console.error(error);
    }
}

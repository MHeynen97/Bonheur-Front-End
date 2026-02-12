
import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;
const PROJECT_ID = import.meta.env.VITE_APP_API_PERSONAL_ID;

export async function subscribeToNewsletter(naam, email) {
    const url = `${BASE_URL}/nieuwsbrief`;

    const response = await axios.post(
        url,
        {
            naam,
            email,
        },
        {
            headers: {
                "novi-education-project-id": PROJECT_ID,
            },
        }
    );

    return response.data;
}

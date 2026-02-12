import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

async function getPageElements() {
    const url = `${BASE_URL}/paginaElementen`;

    try {
        const response = await axios.get(url, {
            headers: {
                "novi-education-project-id": import.meta.env.VITE_APP_API_PERSONAL_ID,
            },
        });

        return response.data;
    } catch (err) {
        console.log(err);
        return [];
    }
}

export default getPageElements;
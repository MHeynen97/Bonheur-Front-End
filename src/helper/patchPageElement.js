import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

async function patchPageElement(id, text) {
    const token = localStorage.getItem("accessToken");

    const url =
        `${BASE_URL}/paginaElementen/${id}`;

    try {
        const response = await axios.patch(
            url,
            { text }, // body
            {
                headers: {
                    "novi-education-project-id": import.meta.env.VITE_APP_API_PERSONAL_ID,
                    Authorization: `Bearer ${token}`
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("Fout bij opslaan pagina-element:", error);
        throw error;
    }
}

export default patchPageElement;
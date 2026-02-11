import axios from "axios";

async function patchPageElement(id, text) {
    const token = localStorage.getItem("accessToken");

    const url =
        `https://novi-backend-api-wgsgz.ondigitalocean.app/api/paginaElementen/${id}`;

    try {
        const response = await axios.patch(
            url,
            { text }, // body
            {
                headers: {
                    "novi-education-project-id":
                        "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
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
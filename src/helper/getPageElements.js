import axios from "axios";

async function getPageElements() {
    const token = localStorage.getItem("accessToken");
    const url = "https://novi-backend-api-wgsgz.ondigitalocean.app/api/paginaElementen";

    try {
        const response = await axios.get(url, {
            headers: {
                "novi-education-project-id": "b1613c9a-2cbd-4ce0-9778-476a8238eddc",
                Authorization: `Bearer ${token}`,
            },
        });

        return response.data;
    } catch (err) {
        console.log(err);
        return [];
    }
}

export default getPageElements;
import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

export async function getBrandImageById(id) {
    const url = `${BASE_URL}/afbeeldingen?merkId=${id}`;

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

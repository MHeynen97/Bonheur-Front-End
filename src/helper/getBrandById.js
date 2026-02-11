import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

export async function getBrandById(id) {
    const { data } = await axios.get(`${BASE_URL}/merken/${id}`, {
        headers: {
            "novi-education-project-id": import.meta.env.VITE_APP_API_PERSONAL_ID,
        },
    });
    return data;
}
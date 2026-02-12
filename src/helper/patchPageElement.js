// helper/patchPageElement.js
import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_BASE_URL;

export async function patchPageElement(id, data) {
    const token = localStorage.getItem("accessToken");
    const url = `${BASE_URL}/paginaElementen/${id}`;

    const isFormData = data instanceof FormData;

    try {
        const response = await axios.patch(url, data, {
            headers: {
                "novi-education-project-id": import.meta.env.VITE_APP_API_PERSONAL_ID,
                Authorization: `Bearer ${token}`,
                ...(isFormData ? {} : { "Content-Type": "application/json" }),
            },
        });
        return response.data;
    } catch (error) {
        console.error("Fout bij opslaan pagina-element:", {
            status: error?.response?.status,
            data: error?.response?.data,
            message: error?.message,
        });
        throw error;
    }
}
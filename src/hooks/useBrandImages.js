import { useEffect, useState } from "react";
import { getBrandImageById } from "../helper/getBrandImageById.js";

export function useBrandImages(brandId) {
    const [brandImages, setBrandImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!brandId) return;

        let cancelled = false;

        async function fetchImages() {
            setLoading(true);
            setError("");

            try {
                const data = await getBrandImageById(brandId);
                if (cancelled) return;

                setBrandImages(Array.isArray(data) ? data : []);
            } catch (e) {
                if (!cancelled) setError("Kon afbeeldingen niet ophalen.");
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchImages();

        return () => {
            cancelled = true;
        };
    }, [brandId]);

    return { brandImages, loading, error };
}
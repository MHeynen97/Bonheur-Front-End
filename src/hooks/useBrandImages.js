import { useEffect, useMemo, useState } from "react";
import { getBrandImages } from "../helper/getBrandImages.js";

export function useBrandImages(brandId) {
    const [allImages, setAllImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!brandId) return;

        let cancelled = false;

        async function fetchImages() {
            setLoading(true);
            setError("");

            try {
                const data = await getBrandImages();
                if (cancelled) return;

                setAllImages(Array.isArray(data) ? data : []);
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

    const brandImages = useMemo(() => {
        if (!brandId) return [];
        return allImages.filter((img) => img.merkId === brandId);
    }, [allImages, brandId]);

    return { brandImages, loading, error };
}
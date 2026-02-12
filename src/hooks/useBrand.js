import { useEffect, useState } from "react";
import { getBrandById } from "../helper/getBrandById.js";

export function useBrand(brandId, initialBrand = null) {
    const [brand, setBrand] = useState(initialBrand);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        // Als we al een brand hebben (via state), niet opnieuw ophalen
        if (brand) return;
        if (!brandId) return;

        let cancelled = false;

        async function fetchBrand() {
            setLoading(true);
            setError("");

            try {
                const data = await getBrandById(brandId);

                if (cancelled) return;

                if (!data) {
                    setError("Merk niet gevonden.");
                    setBrand(null);
                } else {
                    setBrand(data);
                }
            } catch (e) {
                if (!cancelled) setError("Kon merkdetails niet ophalen.");
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchBrand();

        return () => {
            cancelled = true;
        };
        // brand staat bewust in deps: als brand eenmaal gezet is, stopt fetch
    }, [brandId, brand]);

    return { brand, setBrand, loading, error };
}

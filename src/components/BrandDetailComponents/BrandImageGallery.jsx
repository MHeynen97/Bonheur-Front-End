import { useEffect, useMemo, useState } from "react";
import resolveImageSrc from "../../helper/resolveImageSrc";
import "./BrandImageGallery.css";

export default function BrandImageGallery({
                                              images = [],
                                              brandName = "",
                                              loading = false,
                                              error = "",
                                          }) {
    const validImages = useMemo(() => (Array.isArray(images) ? images : []), [images]);
    const [index, setIndex] = useState(0);

    // Als images veranderen (bijv. na fetch), reset index zodat je niet out-of-bounds gaat
    useEffect(() => {
        if (index > validImages.length - 1) setIndex(0);
    }, [validImages.length, index]);

    // reactie op pijltjes toets gebruik
    useEffect(() => {
        if (!validImages.length) return;

        function onKeyDown(e) {
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [validImages.length]);

    function goPrev() {
        setIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
    }

    function goNext() {
        setIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
    }

    if (loading) {
        return (
            <section className="brand-image-gallery">
                <p>Afbeeldingen laden…</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="brand-image-gallery">
                <p className="error">{error}</p>
            </section>
        );
    }

    if (!validImages.length) return null;

    const current = validImages[index];
    const src = resolveImageSrc(current?.afbeelding);

    return (
        <section className="brand-image-gallery">
            <div className="brand-image-gallery-inner">
                <button
                    type="button"
                    className="gallery-btn prev"
                    onClick={goPrev}
                    aria-label="Vorige afbeelding"
                >
                    ‹
                </button>

                {src ? (
                    <img
                        className="brand-image-gallery-image"
                        src={src}
                        alt={`${brandName} afbeelding ${index + 1}`}
                        loading="eager"
                    />
                ) : (
                    <div className="brand-image-gallery-fallback">
                        <p>Afbeelding kon niet geladen worden.</p>
                    </div>
                )}

                <button
                    type="button"
                    className="gallery-btn next"
                    onClick={goNext}
                    aria-label="Volgende afbeelding"
                >
                    ›
                </button>
            </div>

            <div className="gallery-indicator">
                {index + 1} / {validImages.length}
            </div>
        </section>
    );
}
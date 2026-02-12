import resolveImageSrc from "../../helper/resolveImageSrc.js";
import "./BrandHeader.css";

export default function BrandImageGallery({
                                              brandName,
                                              images,
                                              loading,
                                              error,
                                          }) {
    return (
        <section className="brand-images">
            <h2>Afbeeldingen</h2>

            {loading && <p>Afbeeldingen laden…</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error && images.length === 0 && (
                <p>Geen afbeeldingen beschikbaar voor dit merk.</p>
            )}

            <div className="brand-images-grid">
                {images.map((img) => {
                    const src = resolveImageSrc(img.afbeelding);
                    if (!src) return null;

                    return (
                        <img
                            key={img.id}
                            className="brand-image"
                            src={src}
                            alt={`${brandName} afbeelding ${img.id}`}
                            loading="lazy"
                        />
                    );
                })}
            </div>
        </section>
    );
}
import resolveImageSrc from "../../helper/resolveImageSrc.js";
import "./BrandHeader.css"

export default function BrandHeader({ brand }) {
    const logoSrc = resolveImageSrc(brand?.logo);

    return (
        <section className="merken-header">
            {logoSrc && (
                <img
                    className="brand-logo"
                    alt={`${brand.merkNaam} logo`}
                    src={logoSrc}
                />
            )}
            <h1>{brand.merkNaam}</h1>
        </section>
    );
}
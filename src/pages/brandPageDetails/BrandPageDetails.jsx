import { Link, useLocation, useParams } from "react-router-dom";
import "./BrandPageDetails.css";

import { useBrand } from "../../hooks/useBrand.js";
import { useBrandImages } from "../../hooks/useBrandImages.js";

import BrandHeader from "../../components/BrandDetailComponents/BrandHeader.jsx";
import BrandTextSection from "../../components/BrandDetailComponents/BrandTextSection.jsx";
import BrandImageGallery from "../../components/BrandDetailComponents/BrandImageGallery.jsx";

export default function BrandPageDetails() {
    const { id } = useParams();
    const location = useLocation();

    // Zorg dat het een number is, omdat merkId vaak number is
    const brandId = Number(id);

    // 1) brand uit state of ophalen
    const initialBrand = location.state?.brand ?? null;
    const { brand, loading, error } = useBrand(brandId, initialBrand);

    // 2) images ophalen zodra brandId bestaat
    // (we gebruiken brandId uit de route; dat is voldoende om te filteren)
    const {
        brandImages,
        loading: imagesLoading,
        error: imagesError,
    } = useBrandImages(brandId);

    if (loading) return <p>Bezig met laden…</p>;
    if (error) return <p className="error">{error}</p>;
    if (!brand) return null;

    return (
        <>
            <Link to="/merken" className="return-to-brands">
                Terug naar merken
            </Link>

            <BrandHeader brand={brand} />

            <BrandTextSection
                className="merkomschrijving-kort"
                text={brand.merkOmschrijvingKort}
            />

            <BrandTextSection
                className="merkomschrijving-lang"
                text={brand.merkOmschrijving}
            />

            <BrandImageGallery
                brandName={brand.merkNaam}
                images={brandImages}
                loading={imagesLoading}
                error={imagesError}
            />
        </>
    );
}
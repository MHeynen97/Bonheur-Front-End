import Navigation from "../../components/navigationComponent/Navigation.jsx";
import BrandCardComponent from "../../components/brandCardComponent/BrandCardComponent.jsx";

function BrandPage() {

    return (
        <>
            <h1>Merken</h1>
            <div className="brand-component">
                <BrandCardComponent/>
            </div>
        </>
    )
}

export default BrandPage;
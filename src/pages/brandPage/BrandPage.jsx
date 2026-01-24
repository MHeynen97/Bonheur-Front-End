import './BrandPage.css'
import BrandCardComponent from "../../components/brandCardComponent/BrandCardComponent.jsx";

function BrandPage() {

    return (
        <>
            <h1>Merken</h1>
            <div className="searchbarComponentContainer">
                <searchBarComponent />
            </div>
            <div className="brandCardContainer">
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
                <div className="brand-component">
                    <BrandCardComponent/>
                </div>
            </div>
        </>
    )
}

export default BrandPage;
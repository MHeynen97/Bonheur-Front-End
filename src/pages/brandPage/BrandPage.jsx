import './BrandPage.css'
import BrandCardComponent from "../../components/brandCardComponent/BrandCardComponent.jsx";
import SearchBarComponent from "../../components/searchbarComponent/SearchbarComponent.jsx";

function BrandPage() {

    return (
        <>
            <h1>Merken</h1>
            <div className="searchbarComponentContainer">
                <SearchBarComponent/>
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
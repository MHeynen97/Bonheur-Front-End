import './searchbarComponent.css';


export default function SearchBarComponent() {
    function onClick() {
        console.log("clicked");
    }
    return (
        <>
            <div className="searchbarComponent">
                <form className="searchbarComponentForm" onSubmit={onClick}>
                    <input type="text" placeholder=" merknaam" />
                    <button type="submit">Zoek</button>
                </form>
            </div>
        </>
    )
}
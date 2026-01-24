import './searchbarComponent.css';

export default function SearchBarComponent() {
    function onSubmit() {
        console.log("Submitting...");
    }
    return (
        <>
            <div className="searchbarComponent">
                <form onSubmit={onSubmit}>
                    <div>
                        <label form="search">Zoek een merk</label>
                        <input type={'text'} name={'search'}/>
                    </div>
                </form>
            </div>
        </>
    )
}
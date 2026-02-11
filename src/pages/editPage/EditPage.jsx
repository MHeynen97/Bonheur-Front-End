import { useEffect, useState, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import getPageElements from "../../helper/getPageElements.js";
import patchPageElement from "../../helper/patchPageElement.js";
import "./EditPage.css"

function EditPage() {
    const { isAuth } = useContext(AuthContext);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const elementKey = searchParams.get("element");

    const [pageElements, setPageElements] = useState([]);
    const [current, setCurrent] = useState(null);

    const [text, setText] = useState("");
    const [status, setStatus] = useState("idle"); // idle | loading | saving | error
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isAuth) return;

        async function load() {
            try {
                setStatus("loading");
                const data = await getPageElements();
                setPageElements(data);
                const found = data.find((i) => i.element === elementKey) ?? null;
                setCurrent(found);
                setText(found?.text ?? "");
                setStatus("idle");
            } catch (e) {
                setError(e);
                setStatus("error");
            }
        }

        load();
    }, [isAuth, elementKey]);

    async function handleSave() {
        if (!current?.id) return;

        try {
            setStatus("saving");
            setError(null);
            await patchPageElement(current.id, text);
            setStatus("idle");
            navigate(-1); // terug
        } catch (e) {
            setError(e);
            setStatus("error");
        }
    }

    if (!isAuth) return <p>Je moet ingelogd zijn om te bewerken.</p>;
    if (status === "loading") return <p>Laden…</p>;
    if (!elementKey) return <p>Geen element opgegeven.</p>;
    if (!current) return <p>Element niet gevonden: {elementKey}</p>;

    return (
        <div className="editPage-container">
            <h1>Bewerk: {elementKey}</h1>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={8}
                style={{ width: "100%" }}
            />

            <div className="edit-state-buttons" style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button onClick={() => navigate(-1)} type="button">
                    Annuleren
                </button>

                <button onClick={handleSave} type="button" disabled={status === "saving"}>
                    {status === "saving" ? "Opslaan…" : "Opslaan"}
                </button>
            </div>

            {status === "error" && (
                <p style={{ color: "crimson" }}>
                    Opslaan/laden mislukt: {String(error?.message ?? error)}
                </p>
            )}
        </div>
    );
}

export default EditPage;
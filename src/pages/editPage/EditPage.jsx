import { useEffect, useState, useContext, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import {getPageElements} from "../../helper/getPageElements.js";
import {patchPageElement} from "../../helper/patchPageElement.js";
import { fileToBase64 } from "../../helper/fileToBase64.js";
import "./EditPage.css";

function EditPage() {
    const { isAuth } = useContext(AuthContext);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const elementKey = searchParams.get("element");
    const typeParam = searchParams.get("type");

    const [current, setCurrent] = useState(null);
    const [text, setText] = useState("");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");

    const [status, setStatus] = useState("idle"); // idle | loading | saving | error
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isAuth) return;

        async function load() {
            try {
                setStatus("loading");
                const data = await getPageElements();

                const found = data.find((i) => i.element === elementKey) ?? null;
                setCurrent(found);

                setText(found?.text ?? "");
                setPreview(found?.afbeelding ?? "");
                setFile(null);

                setStatus("idle");
            } catch (e) {
                setError(e);
                setStatus("error");
            }
        }

        load();
    }, [isAuth, elementKey]);

    const normalizedType = useMemo(
        () => (typeParam || current?.typeElement || "text").toLowerCase(),
        [typeParam, current]
    );

    const isImageType =
        normalizedType === "image" || normalizedType === "afbeelding";

    function handleFileChange(e) {
        const selected = e.target.files?.[0] ?? null;
        setFile(selected);

        if (selected) {
            setPreview(URL.createObjectURL(selected));
        }
    }

    async function handleSave() {
        if (!current?.id) return;

        try {
            setStatus("saving");
            setError(null);

            if (isImageType) {
                if (!file) throw new Error("Kies eerst een afbeelding");

                const base64 = await fileToBase64(file);

                await patchPageElement(current.id, {
                    afbeelding: base64,
                });
            } else {
                await patchPageElement(current.id, {
                    text,
                });
            }

            navigate(-1);
        } catch (e) {
            setError(e);
            setStatus("error");
        }
    }

    if (!isAuth) return <p>Je moet ingelogd zijn.</p>;
    if (status === "loading") return <p>Laden…</p>;
    if (!current) return <p>Element niet gevonden.</p>;

    return (
        <div className="editPage-container">
            <h1>Bewerk: {elementKey}</h1>

            {isImageType ? (
                <>
                    {preview && (
                        <img
                            src={preview}
                            alt={elementKey}
                            style={{ maxWidth: "100%", marginBottom: 12 }}
                        />
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </>
            ) : (
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={8}
                    style={{ width: "100%" }}
                />
            )}

            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button type="button" onClick={() => navigate(-1)}>
                    Annuleren
                </button>

                <button
                    type="button"
                    onClick={handleSave}
                    disabled={status === "saving"}
                >
                    {status === "saving" ? "Opslaan…" : "Opslaan"}
                </button>
            </div>

            {status === "error" && (
                <p style={{ color: "crimson" }}>
                    Fout: {String(error?.message ?? error)}
                </p>
            )}
        </div>
    );
}

export default EditPage;
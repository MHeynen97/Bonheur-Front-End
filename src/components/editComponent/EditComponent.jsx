import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import getPageElements from "../../helper/getPageElements.js";
import "./EditComponent.css"

function EditComponent({ element, as: Tag = "section", className = "" }) {
    const { isAuth } = useContext(AuthContext);
    const navigate = useNavigate();

    const [pageElements, setPageElements] = useState([]);
    const [status, setStatus] = useState("idle"); // idle | loading | error
    const [error, setError] = useState(null);

    useEffect(() => {
        // Als je NIET ingelogd bent: je wilt nog steeds de content kunnen zien,
        // maar dan haal je het meestal via een public endpoint op.
        // Omdat jouw helper nu auth gebruikt, doen we dit:
        if (!isAuth) {
            setPageElements([]);
            setStatus("idle");
            return;
        }

        let cancelled = false;

        async function load() {
            try {
                setStatus("loading");
                setError(null);
                const data = await getPageElements();
                if (!cancelled) {
                    setPageElements(Array.isArray(data) ? data : []);
                    setStatus("idle");
                }
            } catch (e) {
                if (!cancelled) {
                    setError(e);
                    console.log(error);
                    setStatus("error");
                }
            }
        }

        load();
        return () => { cancelled = true; };
    }, [isAuth]);

    const contentItem =
        pageElements.find((item) => item.element === element) ?? null;

    function handleEdit() {
        navigate(`/edit?element=${encodeURIComponent(element)}`);
    }

    if (status === "loading") return <p>Content laden…</p>;
    if (status === "error") return <p>Er ging iets mis bij laden.</p>;

    return (
        <div className={`editable-block ${className}`}>
            <Tag className="editable-block-content">
                {contentItem?.text ?? ""}
            </Tag>

            {isAuth && (
                <button
                    type="button"
                    className="editable-block-edit-button"
                    onClick={handleEdit}
                    aria-label={`Bewerk content: ${element}`}
                >
                    Bewerk
                </button>
            )}
        </div>
    );
}

export default EditComponent;
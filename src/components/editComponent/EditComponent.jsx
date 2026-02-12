import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext.jsx";
import { getPageElements } from "../../helper/getPageElements.js";
import resolveImageSrc from "../../helper/resolveImageSrc.js";
import "./EditComponent.css";

function EditComponent({ element, as: Wrapper = "section", className = "", type = "" }) {
    const { isAuth } = useContext(AuthContext);
    const navigate = useNavigate();

    const [pageElements, setPageElements] = useState([]);
    const [status, setStatus] = useState("idle"); // idle | loading | error
    const [error, setError] = useState(null);



    useEffect(() => {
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
                    console.error(e); // ✅ fix: log de echte error
                    setStatus("error");
                }
            }
        }

        load();
        return () => {
            cancelled = true;
        };
    }, [element]);

    const contentItem = useMemo(
        () => pageElements.find((item) => item.element === element) ?? null,
        [pageElements, element]
    );

    const normalizedType = (type || contentItem?.typeElement || "text").toLowerCase();

    function handleEdit() {
        navigate(
            `/edit?element=${encodeURIComponent(element)}&type=${encodeURIComponent(normalizedType)}`
        );
    }

    if (status === "loading") return <p>Content laden…</p>;
    if (status === "error") return <p>Er ging iets mis bij laden.</p>;

    if (!contentItem) {
        return (
            <div className={`editable-block ${className}`}>
                <Wrapper className="editable-block-content" />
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

    let content;
    switch (normalizedType) {
        case "afbeelding":
        case "image": {
            const src = resolveImageSrc(contentItem?.afbeelding);

            content = src ? (
                <img
                    className="editable-block-image"
                    src={src}
                    alt={contentItem?.element ?? "afbeelding"}
                />
            ) : null;

            break;
        }

        case "text":
        default:
            content = contentItem?.text ?? "";
            break;
    }

    return (
        <div className={`editable-block ${className}`}>
            <Wrapper className="editable-block-content">{content}</Wrapper>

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
import {useContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {AuthContext} from "../../context/AuthContext.jsx";
import getPageElements from "../../helper/getPageElements.js";

function EditComponent({items, element, as: Tag = "section", className = ""}) {
    const {isAuth} = useContext(AuthContext);
    const navigate = useNavigate();

    const [items, setItems] = useState([]);
    const [status, setStatus] = useState("idle"); // idle | loading | error


    useEffect(() => {
        if (!isAuth) {
            setItems([]);
            return;
        }

        let cancelled = false;

        async function load() {
            setStatus("loading");
            const data = await getPageElements();
            if (!cancelled) {
                setItems(data);
                setStatus("idle");
            }
        }

        load();

        return () => {
            cancelled = true;
        };
    }, [isAuth]);


    const contentItem =
        items.find((item) => item.element === element) ?? null;

    function handleEdit() {
        navigate(`/edit?element=${encodeURIComponent(element)}`);
    }

    if (status === "loading") {
        return <p>Content laden…</p>;
    }

    return (

        <div className={`editable-block ${className}`}>
            <Tag className="editable-block__content">
                {contentItem?.text ?? ""}
            </Tag>

            {isAuth && (
                <button
                    type="button"
                    className="editable-block__editbtn"
                    onClick={handleEdit}
                    aria-label={`Bewerk content: ${element}`}
                >
                    Bewerk
                </button>
            )}
        </div>
    );
}

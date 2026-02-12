export default function resolveImageSrc(value)
{
    if (!value){
     return null;
    }

    // check op volledige base64 opmaak
    if (typeof value === "string" && value.startsWith("data:image/")) {
        return value;
    }

    // check op relatief pad
    if (typeof value === "string" && value.startsWith("/api/")) {
        const base = import.meta.env.VITE_APP_API_BASE_URL; // bv "https://.../api"
        const origin = new URL(base).origin; // bv "https://..."
        return `${origin}${value}`; // => "https://.../api/images/..."
    }

    return null;
}
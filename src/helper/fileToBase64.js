export async function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        if (!file) reject(new Error("Geen bestand meegegeven"));
        const reader = new FileReader();

        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Bestand kon niet gelezen worden"));
        reader.readAsDataURL(file);
    });
}
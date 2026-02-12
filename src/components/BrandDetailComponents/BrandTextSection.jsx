import "./BrandTextSection.css"

export default function BrandTextSection({ className, text }) {
    if (!text) return null;

    return (
        <section className={className}>
            <p>{text}</p>
        </section>
    );
}

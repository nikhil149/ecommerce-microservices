export default function Header({ title, subtitle }) {
    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            {subtitle && <p className="text-gray-400 mt-1">{subtitle}</p>}
        </div>
    );
}

export default function StatCard({ icon, title, value, colorClass = "border-teal-500" }) {
    return (
        <div className={`bg-white p-4 rounded-lg shadow-md flex items-center border-l-4 ${colorClass}`}>
            {icon && <div className="text-3xl mr-4">{icon}</div>}
            <div>
                <div className="text-slate-500 text-sm">{title}</div>
                <div className="text-2xl font-bold text-slate-800">{value}</div>
            </div>
        </div>
    );
}

export default function StatsCard({ icon, label, value, color = 'bg-blue-500', trend }) {
    return (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{icon}</span>
                <span className={`w-3 h-3 rounded-full ${color}`} />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <div className="flex items-center justify-between mt-1">
                <p className="text-sm text-gray-400">{label}</p>
                {trend && (
                    <span className={`text-xs font-medium ${trend > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                )}
            </div>
        </div>
    );
}

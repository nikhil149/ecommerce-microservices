import StatsCard from './StatsCard';
import Header from './Header';

const RECENT_ACTIVITY = [
    { id: '#1001', action: 'New order placed', status: 'Pending', date: '2026-02-18' },
    { id: '#1002', action: 'Product added', status: 'Completed', date: '2026-02-17' },
    { id: '#1003', action: 'User registered', status: 'Completed', date: '2026-02-17' },
    { id: '#1004', action: 'Order shipped', status: 'Completed', date: '2026-02-16' },
    { id: '#1005', action: 'Product updated', status: 'Completed', date: '2026-02-16' },
];

const STATUS_STYLES = {
    Pending: 'bg-yellow-900/50 text-yellow-300',
    Completed: 'bg-emerald-900/50 text-emerald-300',
};

export default function DashboardOverview() {
    const stats = [
        { icon: '📦', label: 'Total Products', value: '1,234', color: 'bg-blue-500', trend: 12 },
        { icon: '🛒', label: 'Total Orders', value: '856', color: 'bg-emerald-500', trend: 8 },
        { icon: '👥', label: 'Users', value: '2,451', color: 'bg-purple-500', trend: 15 },
        { icon: '💰', label: 'Revenue', value: '$45,678', color: 'bg-amber-500', trend: -3 },
    ];

    return (
        <div>
            <Header title="Dashboard" subtitle="Welcome back! Here's what's happening." />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((s) => (
                    <StatsCard key={s.label} {...s} />
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                    <span className="text-xs text-gray-500">Last 7 days</span>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-700">
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Action</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {RECENT_ACTIVITY.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-700/30 transition-colors">
                                <td className="px-6 py-4 text-sm font-mono text-gray-400">{row.id}</td>
                                <td className="px-6 py-4 text-sm text-gray-300">{row.action}</td>
                                <td className="px-6 py-4">
                                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_STYLES[row.status]}`}>
                                        {row.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{row.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

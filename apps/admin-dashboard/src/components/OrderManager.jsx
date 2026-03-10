import { useState } from 'react';
import Header from './Header';
import DataTable from './DataTable';
import Modal from './Modal';

const MOCK_ORDERS = [
    { id: 1, customer_name: 'Alice Johnson', total: 86.39, status: 'pending', items: [{ name: 'Wireless Headphones', quantity: 1, price: 79.99 }], created_at: '2026-02-18T10:00:00Z' },
    { id: 2, customer_name: 'Bob Smith', total: 215.95, status: 'completed', items: [{ name: 'Running Shoes', quantity: 1, price: 129.99 }, { name: 'Yoga Mat', quantity: 2, price: 34.99 }], created_at: '2026-02-17T14:30:00Z' },
    { id: 3, customer_name: 'Carol Lee', total: 49.99, status: 'completed', items: [{ name: 'Silk Scarf', quantity: 1, price: 49.99 }], created_at: '2026-02-16T09:15:00Z' },
    { id: 4, customer_name: 'David Kim', total: 199.99, status: 'cancelled', items: [{ name: 'Smart Watch', quantity: 1, price: 199.99 }], created_at: '2026-02-15T16:45:00Z' },
];

const STATUS_STYLES = {
    pending: 'bg-yellow-900/50 text-yellow-300',
    completed: 'bg-emerald-900/50 text-emerald-300',
    cancelled: 'bg-red-900/50 text-red-300',
};

export default function OrderManager() {
    const [orders] = useState(MOCK_ORDERS);
    const [selected, setSelected] = useState(null);

    const columns = [
        { key: 'id', label: 'Order ID', render: (v) => <span className="font-mono text-gray-400">#{v}</span> },
        { key: 'customer_name', label: 'Customer', render: (v) => <span className="font-medium text-white">{v}</span> },
        { key: 'total', label: 'Total', render: (v) => <span className="text-emerald-400 font-medium">${v.toFixed(2)}</span> },
        {
            key: 'status',
            label: 'Status',
            render: (v) => (
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${STATUS_STYLES[v]}`}>{v}</span>
            ),
        },
        {
            key: 'created_at',
            label: 'Date',
            render: (v) => new Date(v).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        },
    ];

    return (
        <div>
            <Header title="Orders" subtitle={`${orders.length} total orders`} />
            <DataTable columns={columns} data={orders} onRowClick={setSelected} emptyMessage="No orders yet" />

            {/* Order Detail Modal */}
            <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Order #${selected?.id}`}>
                {selected && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-gray-400">Customer</p>
                                <p className="text-white font-medium">{selected.customer_name}</p>
                            </div>
                            <div>
                                <p className="text-gray-400">Status</p>
                                <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${STATUS_STYLES[selected.status]}`}>
                                    {selected.status}
                                </span>
                            </div>
                            <div>
                                <p className="text-gray-400">Date</p>
                                <p className="text-white">{new Date(selected.created_at).toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-gray-400">Total</p>
                                <p className="text-emerald-400 font-bold text-lg">${selected.total.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="border-t border-gray-700 pt-4">
                            <h4 className="text-sm font-medium text-gray-400 mb-3">Items</h4>
                            <div className="space-y-2">
                                {selected.items.map((item, i) => (
                                    <div key={i} className="flex justify-between text-sm bg-gray-700/50 rounded-lg px-4 py-2.5">
                                        <span className="text-gray-300">{item.name} × {item.quantity}</span>
                                        <span className="text-white font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

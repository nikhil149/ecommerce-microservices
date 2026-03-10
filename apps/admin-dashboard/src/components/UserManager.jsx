import { useState } from 'react';
import Header from './Header';
import DataTable from './DataTable';

const MOCK_USERS = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'customer', created_at: '2026-01-15T10:00:00Z' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'customer', created_at: '2026-01-20T14:30:00Z' },
    { id: 3, name: 'Carol Lee', email: 'carol@example.com', role: 'admin', created_at: '2026-02-01T09:15:00Z' },
    { id: 4, name: 'David Kim', email: 'david@example.com', role: 'customer', created_at: '2026-02-10T16:45:00Z' },
    { id: 5, name: 'Eve Chen', email: 'eve@example.com', role: 'customer', created_at: '2026-02-14T11:20:00Z' },
];

const ROLE_STYLES = {
    admin: 'bg-purple-900/50 text-purple-300',
    customer: 'bg-blue-900/50 text-blue-300',
};

export default function UserManager() {
    const [users] = useState(MOCK_USERS);

    const columns = [
        { key: 'id', label: 'ID', render: (v) => <span className="font-mono text-gray-500">#{v}</span> },
        {
            key: 'name',
            label: 'Name',
            render: (v, row) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {v.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                        <p className="font-medium text-white">{v}</p>
                        <p className="text-xs text-gray-500">{row.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: 'role',
            label: 'Role',
            render: (v) => (
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${ROLE_STYLES[v]}`}>{v}</span>
            ),
        },
        {
            key: 'created_at',
            label: 'Joined',
            render: (v) => new Date(v).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        },
    ];

    return (
        <div>
            <Header title="Users" subtitle={`${users.length} registered users`} />
            <DataTable columns={columns} data={users} emptyMessage="No users registered yet" />
        </div>
    );
}

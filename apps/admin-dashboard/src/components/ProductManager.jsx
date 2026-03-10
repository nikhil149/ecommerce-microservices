import { useState, useEffect } from 'react';
import { catalogAPI } from '../services/api';
import Header from './Header';
import DataTable from './DataTable';
import Modal from './Modal';

const MOCK_PRODUCTS = [
    { _id: '1', name: 'Wireless Headphones', price: 79.99, category: 'Electronics', inStock: true },
    { _id: '2', name: 'Organic Coffee Beans', price: 14.99, category: 'Food', inStock: true },
    { _id: '3', name: 'Running Shoes', price: 129.99, category: 'Sports', inStock: true },
    { _id: '4', name: 'Silk Scarf', price: 49.99, category: 'Fashion', inStock: true },
    { _id: '5', name: 'Smart Watch', price: 199.99, category: 'Electronics', inStock: true },
    { _id: '6', name: 'Yoga Mat', price: 34.99, category: 'Sports', inStock: false },
];

export default function ProductManager() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [form, setForm] = useState({ name: '', price: '', category: '', description: '' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        catalogAPI.getProducts()
            .then(setProducts)
            .catch(() => setProducts(MOCK_PRODUCTS))
            .finally(() => setLoading(false));
    }, []);

    const openCreateModal = () => {
        setEditProduct(null);
        setForm({ name: '', price: '', category: '', description: '' });
        setModalOpen(true);
    };

    const openEditModal = (product) => {
        setEditProduct(product);
        setForm({ name: product.name, price: String(product.price), category: product.category, description: product.description || '' });
        setModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const productData = { ...form, price: parseFloat(form.price), inStock: true };
            if (editProduct) {
                // Try API, fallback to local
                try {
                    const updated = await catalogAPI.updateProduct(editProduct._id, productData);
                    setProducts((prev) => prev.map((p) => (p._id === editProduct._id ? updated : p)));
                } catch {
                    setProducts((prev) => prev.map((p) => (p._id === editProduct._id ? { ...p, ...productData } : p)));
                }
            } else {
                // Try API, fallback to local
                try {
                    const created = await catalogAPI.createProduct(productData);
                    setProducts((prev) => [created, ...prev]);
                } catch {
                    setProducts((prev) => [{ _id: String(Date.now()), ...productData }, ...prev]);
                }
            }
            setModalOpen(false);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (product) => {
        if (window.confirm(`Delete "${product.name}"?`)) {
            try {
                await catalogAPI.deleteProduct(product._id);
            } catch {
                // ignored fallback
            }
            setProducts((prev) => prev.filter((p) => p._id !== product._id));
        }
    };

    const columns = [
        { key: '_id', label: 'ID', render: (v) => <span className="font-mono text-xs text-gray-500">#{v}</span> },
        { key: 'name', label: 'Product Name', render: (v) => <span className="font-medium text-white">{v}</span> },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price', render: (v) => <span className="text-emerald-400">${v?.toFixed(2)}</span> },
        {
            key: 'inStock',
            label: 'Status',
            render: (v) => (
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${v ? 'bg-emerald-900/50 text-emerald-300' : 'bg-red-900/50 text-red-300'}`}>
                    {v ? 'In Stock' : 'Out of Stock'}
                </span>
            ),
        },
        {
            key: 'actions',
            label: 'Actions',
            sortable: false,
            render: (_, row) => (
                <div className="flex gap-2">
                    <button onClick={() => openEditModal(row)} className="text-xs px-3 py-1 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 transition-colors">
                        Edit
                    </button>
                    <button onClick={() => handleDelete(row)} className="text-xs px-3 py-1 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-colors">
                        Delete
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <Header title="Products" subtitle={`${products.length} products in catalog`} />
                <button
                    onClick={openCreateModal}
                    className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium text-sm hover:bg-indigo-700 transition-colors flex items-center gap-2"
                >
                    <span>+</span> Add Product
                </button>
            </div>

            {loading ? (
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-12 text-center text-gray-500 animate-pulse">
                    Loading products...
                </div>
            ) : (
                <DataTable columns={columns} data={products} emptyMessage="No products yet — add your first product!" />
            )}

            {/* Create / Edit Modal */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editProduct ? 'Edit Product' : 'Add New Product'}>
                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Product Name</label>
                        <input
                            type="text" required value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Price ($)</label>
                            <input
                                type="number" step="0.01" required value={form.price}
                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-1">Category</label>
                            <select
                                required value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="">Select...</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Food">Food</option>
                                <option value="Sports">Sports</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Home">Home</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description</label>
                        <textarea
                            rows={3} value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                        />
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50">
                            {saving ? 'Saving...' : editProduct ? 'Update Product' : 'Create Product'}
                        </button>
                        <button type="button" onClick={() => setModalOpen(false)} className="px-6 py-2.5 bg-gray-700 text-gray-300 rounded-xl font-medium hover:bg-gray-600 transition-colors">
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

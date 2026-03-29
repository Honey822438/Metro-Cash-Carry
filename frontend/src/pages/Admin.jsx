import React, { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../service/api";
import { Plus, Edit2, Trash2, X, Check, Package, Image as ImageIcon, Tag, DollarSign } from "lucide-react";

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    isActive: true
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getProducts(true);
      setProducts(response.data);
    } catch (err) {
      alert("Only admins can access this page.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.image || "",
        stock: product.stock,
        isActive: product.isActive
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: "", price: "", category: "", image: "", stock: "", isActive: true });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
      } else {
        await addProduct(formData);
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (err) {
      alert("Failed to save product. Ensure you are an admin.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert("Failed to delete product.");
    }
  };

  if (loading) return <div className="text-center py-20">Loading admin panel...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-metroBlue flex items-center">
          <Package className="mr-3 w-8 h-8" /> Product Management
        </h1>
        <button
          onClick={() => handleOpenModal()}
          className="bg-metroYellow text-metroBlue px-6 py-2 rounded-md font-bold hover:bg-yellow-400 transition flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 font-bold text-gray-700">Product</th>
              <th className="px-6 py-4 font-bold text-gray-700">Category</th>
              <th className="px-6 py-4 font-bold text-gray-700">Price</th>
              <th className="px-6 py-4 font-bold text-gray-700">Status</th>
              <th className="px-6 py-4 font-bold text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
                      {product.image ? (
                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-[10px]">IMG</div>
                      )}
                    </div>
                    <span className="font-bold text-gray-800">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-semibold uppercase">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4 font-black text-metroBlue">Rs. {product.price}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded font-semibold uppercase ${
                    product.isActive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  }`}>
                    {product.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => handleOpenModal(product)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
            <div className="bg-metroBlue text-white px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Product Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                    placeholder="e.g. Basmati Rice"
                  />
                  <Package className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Price (Rs.)</label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                      placeholder="0.00"
                    />
                    <DollarSign className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Stock Quantity</label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                      placeholder="0"
                    />
                    <Package className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                    placeholder="e.g. Dairy"
                  />
                  <Tag className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <ImageIcon className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                </div>
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-5 h-5 text-metroBlue border-gray-300 rounded focus:ring-metroBlue"
                />
                <label htmlFor="isActive" className="text-sm font-bold text-gray-700">
                  Visible to Customers (Active)
                </label>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded font-bold hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-metroBlue text-white py-2 rounded font-bold hover:bg-blue-800 transition flex items-center justify-center"
                >
                  <Check className="w-5 h-5 mr-2" /> {editingProduct ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;

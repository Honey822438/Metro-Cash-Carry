import React, { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../service/api";
import { 
  Plus, Edit2, Trash2, X, Check, Package, Image as ImageIcon, 
  Tag, DollarSign, Archive, Eye, EyeOff, AlertCircle, Search
} from "lucide-react";

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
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
      console.error("Fetch error:", err);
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
      alert("Failed to save product. Access Denied.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to mark this product as inactive?")) return;
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      alert("Failed to delete product.");
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "bg-blue-500" },
    { label: "Active Items", value: products.filter(p => p.isActive).length, icon: Check, color: "bg-green-500" },
    { label: "Low Stock", value: products.filter(p => p.stock < 10 && p.stock > 0).length, icon: AlertCircle, color: "bg-yellow-500" },
    { label: "Out of Stock", value: products.filter(p => p.stock === 0).length, icon: Archive, color: "bg-red-500" },
  ];

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-metroBlue border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-500 font-bold animate-pulse uppercase tracking-widest text-xs">Synchronizing Inventory...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pb-20">
      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center group hover:shadow-md transition-all">
            <div className={`${stat.color} p-4 rounded-2xl text-white mr-4 shadow-lg`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text"
            placeholder="Search inventory..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border-2 border-transparent rounded-2xl shadow-sm focus:border-metroBlue transition-all outline-none font-medium"
          />
        </div>
        
        <button
          onClick={() => handleOpenModal()}
          className="w-full md:w-auto bg-metroBlue text-white px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-800 transition shadow-xl hover:shadow-2xl active:scale-[0.98] flex items-center justify-center group"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Add New Product
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em]">Product Info</th>
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em]">Category</th>
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em]">Price</th>
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em]">Inventory</th>
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em]">Visibility</th>
                <th className="px-8 py-5 font-black text-gray-400 uppercase text-[10px] tracking-[0.2em] text-right">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gray-100 rounded-2xl flex-shrink-0 overflow-hidden border-2 border-white shadow-sm group-hover:scale-105 transition-transform">
                        {product.image ? (
                          <img src={product.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400"><ImageIcon className="w-6 h-6" /></div>
                        )}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 leading-tight">{product.name}</p>
                        <p className="text-xs text-gray-400 font-bold mt-0.5">ID: #PRO-{product.id.toString().padStart(4, '0')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-blue-50 text-metroBlue text-[10px] px-3 py-1.5 rounded-full font-black uppercase tracking-wider border border-blue-100">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-5 font-black text-gray-900 text-lg">Rs. {product.price}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className={`font-black text-sm ${
                        product.stock === 0 ? "text-red-500" : 
                        product.stock < 10 ? "text-yellow-600" : "text-gray-900"
                      }`}>
                        {product.stock} Units
                      </span>
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            product.stock === 0 ? "bg-red-500" : 
                            product.stock < 10 ? "bg-yellow-500" : "bg-green-500"
                          }`}
                          style={{ width: `${Math.min(product.stock, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className={`inline-flex items-center px-3 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest ${
                      product.isActive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                    }`}>
                      {product.isActive ? <Eye className="w-3 h-3 mr-1.5" /> : <EyeOff className="w-3 h-3 mr-1.5" />}
                      {product.isActive ? "Live" : "Hidden"}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(product)}
                        className="p-3 bg-white text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl shadow-sm border border-gray-100 transition-all active:scale-90"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-3 bg-white text-red-600 hover:bg-red-600 hover:text-white rounded-xl shadow-sm border border-gray-100 transition-all active:scale-90"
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
      </div>

      {/* Modern Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-metroBlue/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-metroBlue text-white px-10 py-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tight">
                  {editingProduct ? "Update Item" : "New Inventory"}
                </h2>
                <p className="text-blue-200 text-xs font-bold mt-1 uppercase tracking-[0.2em]">Product Specification</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Product Name</label>
                  <div className="relative">
                    <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-metroBlue focus:bg-white transition-all outline-none font-bold"
                      placeholder="e.g. Premium Basmati Rice"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Category</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-metroBlue focus:bg-white transition-all outline-none font-bold"
                      placeholder="e.g. Grocery"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Price (Rs.)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-metroBlue focus:bg-white transition-all outline-none font-bold"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Initial Stock</label>
                  <div className="relative">
                    <Archive className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="number"
                      required
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-metroBlue focus:bg-white transition-all outline-none font-bold"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border-2 border-transparent">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${formData.isActive ? "bg-green-500" : "bg-gray-300"}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.isActive ? "left-7" : "left-1"}`}></div>
                  </button>
                  <span className="text-sm font-black text-gray-700 uppercase tracking-widest">
                    {formData.isActive ? "Live in Store" : "Hidden from Users"}
                  </span>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-metroBlue focus:bg-white transition-all outline-none font-bold text-sm"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-metroYellow text-metroBlue py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] hover:bg-yellow-400 transition shadow-xl hover:shadow-2xl active:scale-[0.98] mt-4"
              >
                {editingProduct ? "Apply Changes" : "Confirm Inventory"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;

import React, { useEffect, useState } from "react";
import { getProducts, addToCart } from "../service/api";
import { Plus, Check, Search, Filter, X, Info, ShoppingCart, MapPin, Phone } from "lucide-react";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const filterProducts = () => {
      let result = products;

      if (selectedCategory !== "All") {
        result = result.filter((p) => p.category === selectedCategory);
      }

      if (searchTerm) {
        result = result.filter((p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setFilteredProducts(result);
    };

    filterProducts();
  }, [searchTerm, selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      console.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId);
      setAddedItems({ ...addedItems, [productId]: true });
      setTimeout(() => {
        setAddedItems({ ...addedItems, [productId]: false });
      }, 2000);
    } catch (err) {
      alert("Please login to add items to cart");
    }
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const scrollToProducts = () => {
    document.getElementById("product-section")?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) return <div className="text-center py-20">Loading products...</div>;

  return (
    <div className="space-y-12">
      {/* Hero / Banner Section */}
      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl bg-metroBlue">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200" 
          alt="Metro Banner" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-16 text-white space-y-4">
          <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter">
            BIG SAVINGS ON <span className="text-metroYellow underline">BULK BUYING!</span>
          </h2>
          <p className="max-w-md text-lg text-gray-200 font-medium">
            Get the best wholesale prices for your business and home. Fresh quality, every day.
          </p>
          <div className="flex gap-4 pt-2">
            <button 
              onClick={scrollToProducts}
              className="bg-metroYellow text-metroBlue px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition transform hover:scale-105 active:scale-95"
            >
              Explore Now
            </button>
            <button 
              onClick={() => setIsLocationModalOpen(true)}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-6 py-2 rounded-full font-bold hover:bg-white/20 transition"
            >
              Our Locations
            </button>
          </div>
        </div>
      </div>

      <div id="product-section">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold text-metroBlue">Our Products</h1>
          
          <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
            {/* Search Bar */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-metroBlue focus:border-metroBlue"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>

            {/* Category Filter */}
            <div className="relative min-w-[150px]">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md appearance-none focus:ring-metroBlue focus:border-metroBlue"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <Filter className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group">
                <div className="h-56 bg-gray-100 relative overflow-hidden">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-gray-400">No Image</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-metroBlue text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest shadow-lg">
                    {product.category}
                  </div>
                  
                  {/* Quick View Button */}
                  <button 
                    onClick={() => openProductModal(product)}
                    className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center backdrop-blur-sm"
                  >
                    <div className="bg-white text-metroBlue p-3 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition duration-300">
                      <Info className="w-6 h-6" />
                    </div>
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-1 truncate" title={product.name}>{product.name}</h3>
                    <div className="flex justify-between items-center mb-5">
                      <p className="text-metroBlue font-black text-2xl tracking-tighter">Rs. {product.price}</p>
                      {product.stock <= 0 ? (
                        <span className="text-red-500 text-[10px] font-black uppercase tracking-widest bg-red-50 px-2 py-1 rounded-md border border-red-100">
                          Out of Stock
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs font-bold bg-gray-50 px-2 py-1 rounded-md">
                          {product.stock} left
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={product.stock <= 0}
                    className={`w-full flex items-center justify-center py-3 rounded-lg font-black uppercase tracking-widest text-sm transition-all duration-300 ${
                      product.stock <= 0
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : addedItems[product.id]
                        ? "bg-green-500 text-white shadow-lg"
                        : "bg-metroYellow text-metroBlue hover:bg-yellow-400 hover:shadow-lg active:transform active:scale-95"
                    }`}
                  >
                    {product.stock <= 0 ? (
                      "Unavailable"
                    ) : addedItems[product.id] ? (
                      <>
                        <Check className="w-5 h-5 mr-2" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-5 h-5 mr-2" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-500 text-lg font-medium">No products match your search or filter.</p>
              <button 
                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
                className="text-metroBlue font-black mt-3 hover:underline text-sm uppercase tracking-widest"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Product Details Modal */}
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 bg-white/80 hover:bg-white p-2 rounded-full text-gray-800 shadow-md transition"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Modal Image */}
            <div className="md:w-1/2 h-64 md:h-auto bg-gray-100">
              {selectedProduct.image ? (
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
              )}
            </div>

            {/* Modal Content */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className="text-metroBlue font-black text-xs uppercase tracking-[0.2em] mb-4 inline-block bg-blue-50 px-3 py-1 rounded-full w-fit">
                {selectedProduct.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">{selectedProduct.name}</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Quality products sourced directly for you. Perfect for both business and home needs. 
                Get the best wholesale price only at Metro.
              </p>
              
              <div className="flex items-end justify-between mb-8 pb-8 border-b border-gray-100">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Price</p>
                  <p className="text-4xl font-black text-metroBlue">Rs. {selectedProduct.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Stock Status</p>
                  <p className={`font-bold ${selectedProduct.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                    {selectedProduct.stock > 0 ? `${selectedProduct.stock} Units Available` : "Out of Stock"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    handleAddToCart(selectedProduct.id);
                    setIsModalOpen(false);
                  }}
                  disabled={selectedProduct.stock <= 0}
                  className={`flex-1 flex items-center justify-center py-4 rounded-xl font-black uppercase tracking-widest transition shadow-lg hover:shadow-xl active:transform active:scale-95 ${
                    selectedProduct.stock <= 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-metroYellow text-metroBlue hover:bg-yellow-400"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 mr-3" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Locations Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsLocationModalOpen(false)}
              className="absolute top-4 right-4 z-50 bg-gray-100 hover:bg-gray-200 p-2 rounded-full text-gray-800 transition"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-black text-metroBlue mb-6 flex items-center">
                <MapPin className="mr-3 w-8 h-8 text-metroYellow" /> Our Locations
              </h2>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-metroBlue transition group">
                  <h3 className="font-black text-xl text-gray-900 mb-2 group-hover:text-metroBlue transition">METRO DHA Islamabad</h3>
                  <p className="text-gray-600 flex items-start">
                    <MapPin className="w-5 h-5 mr-2 text-metroYellow shrink-0 mt-0.5" />
                    Plot 1-A, Sector A, DHA Phase 1, Near World Trade Center, Islamabad, Pakistan
                  </p>
                  <p className="text-gray-400 text-sm mt-4 font-bold flex items-center">
                    <Phone className="w-4 h-4 mr-2" /> +92 (051) 111-786-622
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-metroBlue transition group">
                  <h3 className="font-black text-xl text-gray-900 mb-2 group-hover:text-metroBlue transition">METRO Thokar Niaz Baig</h3>
                  <p className="text-gray-600 flex items-start">
                    <MapPin className="w-5 h-5 mr-2 text-metroYellow shrink-0 mt-0.5" />
                    2-KM Multan Road, Thokar Niaz Baig, Lahore, Pakistan
                  </p>
                  <p className="text-gray-400 text-sm mt-4 font-bold flex items-center">
                    <Phone className="w-4 h-4 mr-2" /> +92 (042) 111-786-622
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setIsLocationModalOpen(false)}
                className="w-full mt-8 bg-metroBlue text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-blue-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;

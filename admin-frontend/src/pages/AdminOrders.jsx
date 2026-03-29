import React, { useEffect, useState } from "react";
import { getAllOrders } from "../service/api";
import { 
  ClipboardList, User, Calendar, DollarSign, 
  ChevronDown, ChevronUp, Package, Clock, 
  CheckCircle2, CreditCard, Phone, Mail,
  Search, ArrowUpRight, ShoppingBag
} from "lucide-react";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getAllOrders();
      setOrders(response.data);
    } catch (err) {
      console.error("Order fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const filteredOrders = orders.filter(o => 
    o.id.toString().includes(searchTerm) || 
    o.user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ClipboardList, color: "bg-blue-500" },
    { label: "Pending COD", value: orders.filter(o => o.payment?.method === "COD" && o.payment?.status === "PENDING").length, icon: Clock, color: "bg-orange-500" },
    { label: "Card Payments", value: orders.filter(o => o.payment?.method === "CARD").length, icon: CreditCard, color: "bg-green-500" },
    { label: "Total Revenue", value: `Rs. ${orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}`, icon: DollarSign, color: "bg-purple-500" },
  ];

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-metroBlue border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-500 font-bold animate-pulse uppercase tracking-widest text-xs">Retrieving Global Orders...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pb-20">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center group hover:shadow-md transition-all">
            <div className={`${stat.color} p-4 rounded-2xl text-white mr-4 shadow-lg`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <h1 className="text-3xl font-black text-metroBlue uppercase tracking-tight flex items-center">
          <ClipboardList className="mr-3 w-8 h-8 text-metroYellow" /> Order Ledger
        </h1>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text"
            placeholder="Search by ID or Customer Email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border-2 border-transparent rounded-2xl shadow-sm focus:border-metroBlue transition-all outline-none font-medium"
          />
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white p-20 text-center rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-200" />
          </div>
          <p className="text-gray-400 font-black uppercase tracking-widest">No matching orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Header Row */}
          <div className="hidden lg:grid grid-cols-7 gap-4 px-10 py-4 bg-transparent font-black text-gray-400 text-[10px] uppercase tracking-[0.2em]">
            <span className="col-span-1">ID</span>
            <span className="col-span-2">Customer Info</span>
            <span className="col-span-1">Date</span>
            <span className="col-span-1">Total</span>
            <span className="col-span-1">Method</span>
            <span className="col-span-1 text-right">Status</span>
          </div>
          
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden group hover:border-metroBlue/30 transition-all">
              <div 
                className="p-8 cursor-pointer hover:bg-blue-50/30 transition-colors grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 items-center"
                onClick={() => toggleOrder(order.id)}
              >
                <div className="flex flex-col">
                  <span className="lg:hidden text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Order ID</span>
                  <span className="font-black text-gray-900 text-sm">#MET-{order.id.toString().padStart(6, '0')}</span>
                </div>
                
                <div className="flex flex-col lg:col-span-2">
                  <span className="lg:hidden text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Customer</span>
                  <div className="flex items-center text-gray-700">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mr-3 text-metroBlue">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm truncate">{order.user.email}</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="lg:hidden text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Date</span>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-300" />
                    <span className="text-xs font-bold">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="lg:hidden text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Amount</span>
                  <span className="font-black text-metroBlue">Rs. {order.total.toLocaleString()}</span>
                </div>

                <div className="flex flex-col">
                  <span className="lg:hidden text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Payment</span>
                  <div className={`inline-flex items-center text-[10px] font-black uppercase tracking-widest ${
                    order.payment?.method === "CARD" ? "text-purple-600" : "text-orange-600"
                  }`}>
                    {order.payment?.method === "CARD" ? <CreditCard className="w-3 h-3 mr-1.5" /> : <DollarSign className="w-3 h-3 mr-1.5" />}
                    {order.payment?.method}
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-6">
                  <div className={`px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center ${
                    order.payment?.status === "COMPLETED" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
                  }`}>
                    {order.payment?.status === "COMPLETED" ? <CheckCircle2 className="w-3 h-3 mr-1.5" /> : <Clock className="w-3 h-3 mr-1.5" />}
                    {order.payment?.status === "COMPLETED" ? "Processed" : "Pending"}
                  </div>
                  <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-metroBlue group-hover:text-white transition-colors">
                    {expandedOrder === order.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {expandedOrder === order.id && (
                <div className="border-t border-gray-50 bg-gray-50/50 p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Order Items */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-2 mb-6">
                        <Package className="w-5 h-5 text-metroBlue" />
                        <h4 className="font-black text-gray-900 uppercase text-xs tracking-[0.2em]">Manifest Details</h4>
                      </div>
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center justify-between bg-white p-5 rounded-2xl border border-gray-100 shadow-sm group/item hover:border-metroBlue/20 transition-all">
                            <div className="flex items-center gap-5">
                              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
                                {item.product.image ? (
                                  <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                                ) : (
                                  <Package className="w-6 h-6 text-gray-200" />
                                )}
                              </div>
                              <div>
                                <p className="font-black text-gray-900 text-sm group-hover/item:text-metroBlue transition-colors">{item.product.name}</p>
                                <p className="text-xs text-gray-400 font-bold mt-1">
                                  <span className="text-metroBlue font-black">{item.quantity}</span> Units × Rs. {item.price}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-black text-gray-900">Rs. {(item.quantity * item.price).toLocaleString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer & Payment Info */}
                    <div className="space-y-6">
                      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <h4 className="font-black text-gray-900 uppercase text-xs tracking-[0.2em] mb-6 flex items-center">
                          <User className="w-4 h-4 mr-2 text-metroBlue" /> Logistics Info
                        </h4>
                        <div className="space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Contact Phone</p>
                            <p className="text-sm font-bold text-gray-800 flex items-center">
                              <Phone className="w-3.5 h-3.5 mr-2 text-blue-400" />
                              {order.payment?.phoneNumber || "Not Provided"}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Payment Method</p>
                            <p className="text-sm font-bold text-gray-800 flex items-center">
                              <CreditCard className="w-3.5 h-3.5 mr-2 text-blue-400" />
                              {order.payment?.method === "CARD" ? `Card (${order.payment.cardNumber})` : "Cash on Delivery"}
                            </p>
                          </div>
                          <div className="pt-4 border-t border-gray-50 mt-4">
                            <button className="w-full py-3 bg-gray-50 hover:bg-metroBlue hover:text-white text-gray-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center group/btn">
                              Update Status
                              <ArrowUpRight className="w-3.5 h-3.5 ml-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;

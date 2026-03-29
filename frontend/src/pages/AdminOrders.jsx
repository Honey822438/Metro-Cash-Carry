import React, { useEffect, useState } from "react";
import { getAllOrders } from "../service/api";
import { ClipboardList, User, Calendar, DollarSign, ChevronDown, ChevronUp, Package } from "lucide-react";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getAllOrders();
      setOrders(response.data);
    } catch (err) {
      alert("Failed to fetch all orders. Access denied.");
    } finally {
      setLoading(false);
    }
  };

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (loading) return <div className="text-center py-20">Loading customer orders...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-metroBlue mb-8 flex items-center">
        <ClipboardList className="mr-3 w-8 h-8" /> All Customer Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg shadow-sm border border-gray-200">
          <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-xl">No orders have been placed yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="hidden lg:grid grid-cols-6 gap-4 px-6 py-3 bg-gray-100 font-bold text-gray-600 text-sm uppercase rounded-t-lg">
            <span>Order ID</span>
            <span className="col-span-2">Customer</span>
            <span>Date</span>
            <span>Total</span>
            <span className="text-right">Status</span>
          </div>
          
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-gray-50 transition grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-center"
                onClick={() => toggleOrder(order.id)}
              >
                <div className="flex flex-col">
                  <span className="lg:hidden text-xs text-gray-400 font-bold">ORDER ID</span>
                  <span className="font-bold text-gray-800">#MET-{order.id.toString().padStart(6, '0')}</span>
                </div>
                
                <div className="flex flex-col lg:col-span-2">
                  <span className="lg:hidden text-xs text-gray-400 font-bold">CUSTOMER</span>
                  <div className="flex items-center text-gray-700">
                    <User className="w-4 h-4 mr-2 text-gray-400" />
                    <span className="font-medium truncate">{order.user.email}</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="lg:hidden text-xs text-gray-400 font-bold">DATE</span>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    <span>{new Date(order.id * 1000).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <span className="lg:hidden text-xs text-gray-400 font-bold">TOTAL</span>
                  <div className="flex items-center text-metroBlue font-black">
                    <DollarSign className="w-4 h-4 mr-1 text-gray-400" />
                    <span>Rs. {order.total}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-4">
                  <span className="bg-green-100 text-green-700 text-[10px] px-3 py-1 rounded-full font-bold uppercase">
                    Paid & Delivered
                  </span>
                  {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>

              {expandedOrder === order.id && (
                <div className="border-t border-gray-100 bg-gray-50 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Package className="w-4 h-4 text-gray-400" />
                    <h4 className="font-bold text-gray-700 uppercase text-xs tracking-widest">Order Items</h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded border border-gray-200 shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                            {item.product.image ? (
                              <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-[10px] text-gray-400">IMG</span>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-sm">{item.product.name}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity} × Rs. {item.price}</p>
                          </div>
                        </div>
                        <p className="font-bold text-gray-800 text-sm">Rs. {item.quantity * item.price}</p>
                      </div>
                    ))}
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

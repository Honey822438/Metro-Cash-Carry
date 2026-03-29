import React, { useEffect, useState } from "react";
import { getOrders } from "../service/api";
import { Package, Calendar, CreditCard, ChevronDown, ChevronUp } from "lucide-react";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (err) {
      console.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (loading) return <div className="text-center py-20">Loading your orders...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-metroBlue mb-8 flex items-center">
        <Package className="mr-3 w-8 h-8" /> Your Order History
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg shadow-sm border border-gray-200">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-xl">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-gray-50 transition flex flex-wrap items-center justify-between gap-4"
                onClick={() => toggleOrder(order.id)}
              >
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Order ID</p>
                    <p className="font-bold text-gray-800">#MET-{order.id.toString().padStart(6, '0')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Date</p>
                    <div className="flex items-center text-gray-800 font-medium">
                      <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Amount</p>
                    <div className="flex items-center text-metroBlue font-black">
                      <CreditCard className="w-4 h-4 mr-1 text-gray-400" />
                      Rs. {order.total}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-bold uppercase">
                    Delivered
                  </span>
                  {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>

              {expandedOrder === order.id && (
                <div className="border-t border-gray-100 bg-gray-50 p-6">
                  <h4 className="font-bold text-gray-700 mb-4 uppercase text-xs tracking-widest">Order Items</h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                            {item.product.image ? (
                              <img src={item.product.image} alt="" className="w-full h-full object-cover rounded" />
                            ) : (
                              <span className="text-[10px] text-gray-400">IMG</span>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-gray-800">{item.product.name}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity} × Rs. {item.price}</p>
                          </div>
                        </div>
                        <p className="font-bold text-gray-800">Rs. {item.quantity * item.price}</p>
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

export default Orders;

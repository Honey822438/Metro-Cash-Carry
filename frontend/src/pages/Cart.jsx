import React, { useEffect, useState } from "react";
import { getCart, placeOrder, updateCartItem, removeFromCart } from "../service/api";
import { Trash2, ShoppingBag, Plus, Minus, ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [paymentDetails, setPaymentDetails] = useState({
    phoneNumber: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await getCart();
      setCart(response.data);
    } catch (err) {
      console.error("Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (cartItemId, currentQty, delta) => {
    const newQty = currentQty + delta;
    if (newQty < 1) return;
    
    try {
      await updateCartItem(cartItemId, newQty);
      fetchCart();
    } catch (err) {
      alert("Failed to update quantity");
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    if (!window.confirm("Remove this item from your cart?")) return;
    
    try {
      await removeFromCart(cartItemId);
      fetchCart();
    } catch (err) {
      alert("Failed to remove item");
    }
  };

  const total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (paymentMethod === "CARD" && (!paymentDetails.cardNumber || !paymentDetails.cvv)) {
      alert("Please enter card details");
      return;
    }
    if (!paymentDetails.phoneNumber) {
      alert("Please enter your phone number");
      return;
    }

    setProcessing(true);
    try {
      await placeOrder({ 
        total, 
        paymentMethod, 
        phoneNumber: paymentDetails.phoneNumber,
        cardNumber: paymentMethod === "CARD" ? paymentDetails.cardNumber : null
      });
      alert("Order placed successfully!");
      setCart({ items: [] });
    } catch (err) {
      alert(err.response?.data?.message || "Checkout failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading cart...</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-metroBlue flex items-center">
          <ShoppingBag className="mr-3 w-8 h-8" /> Your Cart
        </h1>
        <Link to="/" className="text-metroBlue hover:underline flex items-center font-semibold">
          <ArrowLeft className="mr-2 w-5 h-5" /> Continue Shopping
        </Link>
      </div>

      {cart.items.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg shadow-sm border border-gray-200">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-xl mb-6">Your cart is currently empty.</p>
          <Link 
            to="/" 
            className="bg-metroBlue text-white px-8 py-3 rounded-md font-bold hover:bg-blue-800 transition inline-block"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                  {item.product.image ? (
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">IMG</div>
                  )}
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-bold text-xl text-gray-800 mb-1">{item.product.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{item.product.category}</p>
                  <p className="font-bold text-metroBlue">Rs. {item.product.price} / unit</p>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-4">
                  <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                    <button 
                      onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                      className="p-2 hover:bg-gray-100 transition text-gray-600 disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 font-bold text-gray-800">{item.quantity}</span>
                    <button 
                      onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                      className="p-2 hover:bg-gray-100 transition text-gray-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-black text-metroBlue text-xl">Rs. {item.product.price * item.quantity}</p>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 mt-1 flex items-center text-sm font-semibold ml-auto"
                    >
                      <Trash2 className="w-4 h-4 mr-1" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 h-fit sticky top-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Checkout</h2>
            
            {/* Payment Method Selection */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("COD")}
                  className={`py-2 px-4 rounded-md text-sm font-bold border transition ${
                    paymentMethod === "COD" 
                      ? "bg-metroBlue text-white border-metroBlue" 
                      : "bg-white text-gray-600 border-gray-300 hover:border-metroBlue"
                  }`}
                >
                  Cash on Delivery
                </button>
                <button
                  onClick={() => setPaymentMethod("CARD")}
                  className={`py-2 px-4 rounded-md text-sm font-bold border transition ${
                    paymentMethod === "CARD" 
                      ? "bg-metroBlue text-white border-metroBlue" 
                      : "bg-white text-gray-600 border-gray-300 hover:border-metroBlue"
                  }`}
                >
                  Credit/Debit Card
                </button>
              </div>
            </div>

            {/* Payment Details Form */}
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g. 03001234567"
                  value={paymentDetails.phoneNumber}
                  onChange={(e) => setPaymentDetails({...paymentDetails, phoneNumber: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                />
              </div>

              {paymentMethod === "CARD" && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="**** **** **** ****"
                      value={paymentDetails.cardNumber}
                      onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={paymentDetails.expiry}
                        onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">CVV</label>
                      <input
                        type="password"
                        placeholder="***"
                        value={paymentDetails.cvv}
                        onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-metroBlue focus:border-metroBlue"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8 pt-4 border-t border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({cart.items.length} items)</span>
                <span className="font-semibold text-gray-800">Rs. {total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Delivery</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-800">Total Amount</span>
                  <span className="text-2xl font-black text-metroBlue">Rs. {total}</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleCheckout}
              disabled={processing}
              className={`w-full py-4 rounded-md font-bold text-lg transition shadow-md ${
                processing 
                  ? "bg-gray-400 cursor-not-allowed" 
                  : "bg-metroYellow text-metroBlue hover:bg-yellow-400 hover:shadow-lg active:transform active:scale-[0.98]"
              }`}
            >
              {processing ? "Processing..." : "Complete Purchase"}
            </button>
            
            <div className="mt-6 flex items-center justify-center text-gray-400 text-xs gap-4">
              <span className="flex items-center"><Check className="w-3 h-3 mr-1" /> Secure Payment</span>
              <span className="flex items-center"><Check className="w-3 h-3 mr-1" /> Quality Guarantee</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

import React, { useState, useEffect } from 'react';
import { apiService } from '../apiService';
import { ShoppingCart, LogOut, Eye, History } from 'lucide-react';

function ItemList({ onLogout }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [notification, setNotification] = useState('');
  const username = localStorage.getItem('username');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await apiService.getItems();
      setItems(response.data);
    } catch (err) {
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (itemId) => {
    try {
      await apiService.addToCart(itemId, 1);
      showNotification(`Item added to cart`);
      // Fetch updated cart
      fetchCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Error adding item to cart');
    }
  };

  const fetchCart = async () => {
    try {
      const response = await apiService.getCart(userId);
      if (response.data && response.data.items) {
        setCartItems(response.data.items);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await apiService.getOrders(userId);
      setOrders(response.data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const handleViewCart = () => {
    fetchCart();
    setShowCartModal(true);
  };

  const handleViewOrders = () => {
    fetchOrders();
    setShowOrderModal(true);
  };

  const handleCheckout = async () => {
    try {
      await apiService.checkout();
      showNotification('Order successful!');
      setShowCartModal(false);
      setCartItems([]);
      // Fetch updated orders
      fetchOrders();
    } catch (err) {
      console.error('Error during checkout:', err);
      alert('Error placing order: ' + err.response?.data?.message);
    }
  };

  const handleLogout = async () => {
    try {
      await apiService.logout();
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('username');
      onLogout();
    } catch (err) {
      console.error('Error during logout:', err);
    }
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
            <p className="text-gray-600 text-sm">Welcome, {username}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleViewCart}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
            >
              <ShoppingCart size={20} />
              Cart ({cartItems.length})
            </button>
            <button
              onClick={handleViewOrders}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
            >
              <History size={20} />
              Orders
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mx-4 mt-4">
          {notification}
        </div>
      )}

      {/* Items Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Items</h2>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600">${item.price}</span>
                  <button
                    onClick={() => handleAddToCart(item._id)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Cart Modal */}
      {showCartModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Shopping Cart</h2>
            
            {cartItems.length === 0 ? (
              <p className="text-gray-600 mb-4">Your cart is empty</p>
            ) : (
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {cartItems.map((cartItem) => (
                  <div key={cartItem._id} className="border-b pb-2">
                    <p className="font-semibold text-gray-800">{cartItem.itemId?.name}</p>
                    <p className="text-sm text-gray-600">Quantity: {cartItem.quantity}</p>
                    <p className="text-sm text-blue-600 font-semibold">
                      Price: ${cartItem.itemId?.price * cartItem.quantity}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setShowCartModal(false)}
                className="flex-1 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg transition"
              >
                Close
              </button>
              {cartItems.length > 0 && (
                <button
                  onClick={handleCheckout}
                  className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
                >
                  Checkout
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Orders Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Order History</h2>
            
            {orders.length === 0 ? (
              <p className="text-gray-600 mb-4">No orders yet</p>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {orders.map((order) => (
                  <div key={order._id} className="border-b pb-3 bg-gray-50 p-3 rounded">
                    <p className="font-semibold text-gray-800">Order ID: {order._id.substring(0, 8)}...</p>
                    <p className="text-sm text-gray-600">Items: {order.items.length}</p>
                    <p className="text-sm text-blue-600 font-semibold">Total: ${order.totalPrice}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowOrderModal(false)}
              className="w-full mt-4 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ItemList;

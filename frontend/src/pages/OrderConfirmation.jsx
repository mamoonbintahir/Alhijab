import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import ReviewForm from '../components/ReviewForm';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`/api/orders/${orderId}`);
        setOrder(response.data);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light">
        <div className="text-gray-600">Loading order details...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light">
        <div className="text-center">
          <p className="text-2xl text-gray-600 mb-8">Order not found</p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light">
      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            {/* Success Message */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-8xl mb-6"
              >
                ✨
              </motion.div>
              <h1 className="text-5xl font-serif text-dark mb-4">Order Confirmed!</h1>
              <p className="text-lg text-gray-600">
                Thank you for your purchase. Your order has been successfully placed.
              </p>
            </div>

            {/* Order Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-8 mb-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-200">
                <div>
                  <h3 className="font-semibold text-dark mb-4 text-lg">Order Details</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-gray-600">Order ID:</span>
                      <span className="font-mono font-semibold ml-2">{order._id}</span>
                    </p>
                    <p>
                      <span className="text-gray-600">Status:</span>
                      <span className="ml-2 inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold capitalize">
                        {order.status}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-600">Date:</span>
                      <span className="ml-2">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </p>
                    <p>
                      <span className="text-gray-600">Payment:</span>
                      <span className="ml-2 capitalize">{order.paymentMethod.replace('-', ' ')}</span>
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-dark mb-4 text-lg">Shipping To</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p className="font-medium text-dark">{order.customer.name}</p>
                    <p>{order.customer.address}</p>
                    <p>{order.customer.city}, {order.customer.postalCode}</p>
                    <p>{order.customer.email}</p>
                    <p>{order.customer.phone}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="font-semibold text-dark mb-4 text-lg">Items Ordered</h3>
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-dark">{item.name}</p>
                        <p className="text-xs text-gray-600">
                          Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-serif text-lg text-primary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Order Total */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Subtotal:</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between items-center text-lg font-serif">
                  <span className="text-dark">Total:</span>
                  <span className="text-primary">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-blue-50 border-l-4 border-primary p-6 rounded mb-8"
            >
              <h3 className="font-semibold text-dark mb-2">What Happens Next?</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>✓ Your order has been received and is being prepared</li>
                <li>✓ You will receive a confirmation email shortly</li>
                <li>✓ Your items will be shipped within 2-3 business days</li>
                <li>✓ Payment will be collected upon delivery (COD)</li>
              </ul>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Link to="/shop" className="btn-primary w-full block text-center">
                  Continue Shopping
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1"
              >
                <Link to="/" className="btn-secondary w-full block text-center">
                  Back to Home
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Review Section */}
      <section className="section-padding bg-gradient-to-b from-white to-light">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <ReviewForm 
              orderId={orderId} 
              products={order.items || []}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

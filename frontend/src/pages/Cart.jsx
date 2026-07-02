import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  return (
    <div className="min-h-screen bg-light">
      <section className="section-padding bg-gradient-to-r from-primary to-secondary">
        <div className="container-max">
          <h1 className="text-5xl font-serif text-white">Shopping Cart</h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-2xl text-gray-600 mb-8">Your cart is empty</p>
              <Link to="/shop" className="btn-primary">
                Continue Shopping
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-2 space-y-4"
              >
                {cart.map((item) => (
                  <motion.div
                    key={`${item._id}-${item.size}-${item.color}`}
                    variants={itemVariants}
                    className="bg-white rounded-lg shadow-md p-6 flex gap-4"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-gradient-to-br from-secondary to-primary rounded-lg flex-shrink-0 flex items-center justify-center">
                      {item.images && item.images[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="text-3xl">👗</div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow">
                      <h3 className="font-serif text-lg text-dark mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <p className="font-semibold text-primary">${item.price}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.size, item.color, item.quantity - 1)
                          }
                          className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                        >
                          −
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.size, item.color, item.quantity + 1)
                          }
                          className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Subtotal & Remove */}
                    <div className="text-right flex flex-col justify-between">
                      <p className="font-serif text-lg text-dark">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeFromCart(item._id, item.size, item.color)}
                        className="text-red-600 hover:text-red-800 font-medium text-sm"
                      >
                        Remove
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Cart Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1"
              >
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                  <h2 className="text-2xl font-serif text-dark mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium">Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-medium">Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-dark">Total</span>
                      <span className="text-2xl font-serif text-primary">
                        ${getTotalPrice().toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Link to="/checkout" className="btn-primary w-full block text-center mb-4">
                    Proceed to Checkout
                  </Link>

                  <Link to="/shop" className="btn-secondary w-full block text-center">
                    Continue Shopping
                  </Link>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={clearCart}
                    className="w-full mt-4 px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50 transition"
                  >
                    Clear Cart
                  </motion.button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

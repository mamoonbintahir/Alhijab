import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProductImage, getCategoryGradient } from '../utils/imageUtils';

export default function ProductCard({ product }) {
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const productImage = getProductImage(product.name, product.category);
  const gradient = getCategoryGradient(product.category);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group h-full"
    >
      <Link to={`/product/${product._id}`}>
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
          {/* Product Image Container */}
          <div className={`relative h-64 overflow-hidden bg-gradient-to-br ${gradient}`}>
            {/* Animated background */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0"
            />

            {/* Image Skeleton Loader */}
            {!isImageLoaded && !imageError && (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
              />
            )}

            {/* Product Image */}
            <motion.img
              src={imageError ? undefined : productImage}
              alt={product.name}
              onLoad={() => setIsImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                isImageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isImageLoaded ? 1 : 0 }}
            />

            {/* Fallback Icon */}
            {!isImageLoaded || imageError ? (
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute inset-0 flex items-center justify-center text-5xl"
              >
                👗
              </motion.div>
            ) : null}

            {/* Featured Badge */}
            {product.isFeatured && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-4 right-4 bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg"
              >
                ✨ Featured
              </motion.div>
            )}

            {/* Stock Status Overlay */}
            {product.stock <= 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                className="absolute inset-0 bg-black flex items-center justify-center"
              >
                <span className="text-white font-bold text-xl">Out of Stock</span>
              </motion.div>
            )}

            {/* Overlay On Hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white text-primary px-6 py-3 rounded-lg font-semibold"
              >
                View Details
              </motion.div>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            {/* Name and Description */}
            <div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-lg text-dark mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300"
              >
                {product.name}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-sm text-gray-600 mb-4 line-clamp-2"
              >
                {product.description}
              </motion.p>
            </div>

            {/* Price and Stock */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-serif text-primary font-bold"
                >
                  ${product.price.toFixed(2)}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    product.stock > 5
                      ? 'bg-green-100 text-green-700'
                      : product.stock > 0
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {product.stock > 0 ? `${product.stock} left` : 'Sold Out'}
                </motion.span>
              </div>

              {/* Colors Preview */}
              {product.colors && product.colors.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="flex gap-2 pt-2 border-t border-gray-200"
                >
                  <span className="text-xs text-gray-600 self-center">Colors:</span>
                  {product.colors.slice(0, 5).map((color, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.2 }}
                      className="w-5 h-5 rounded-full border-2 border-gray-300 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                  {product.colors.length > 5 && (
                    <span className="text-xs text-gray-500 self-center">
                      +{product.colors.length - 5}
                    </span>
                  )}
                </motion.div>
              )}

              {/* Category Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${gradient} text-white w-fit`}
              >
                {product.category}
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

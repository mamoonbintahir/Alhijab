import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function ReviewForm({ orderId, products, onReviewSubmitted }) {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?._id || '');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !comment.trim() || !customerName.trim() || !customerEmail.trim()) {
      alert('Please fill in all fields');
      return;
    }

    try {
      setIsSubmitting(true);
      await axios.post('http://localhost:5000/api/reviews', {
        orderId,
        productId: selectedProductId,
        customerName,
        customerEmail,
        rating,
        title,
        comment,
      });

      setSubmitted(true);
      setTitle('');
      setComment('');
      setCustomerName('');
      setCustomerEmail('');
      setRating(5);

      if (onReviewSubmitted) {
        onReviewSubmitted();
      }

      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-white to-light rounded-2xl border-2 border-secondary border-opacity-20 p-8"
    >
      <h3 className="text-3xl font-serif text-dark mb-2">Share Your Experience</h3>
      <p className="text-gray-600 mb-8">Help other customers by sharing your review</p>

      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="mb-6 p-4 bg-green-100 border-2 border-green-500 rounded-lg text-green-700 font-semibold"
        >
          Thank you for your review! It has been submitted successfully.
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Product Selection */}
        <div>
          <label className="block font-semibold text-dark mb-2">Select Product</label>
          <select
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(e.target.value)}
            className="w-full px-4 py-3 border-2 border-secondary rounded-lg focus:border-primary outline-none transition"
          >
            {products.map((product) => (
              <option key={product._id} value={product._id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        {/* Star Rating */}
        <div>
          <label className="block font-semibold text-dark mb-3">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className="focus:outline-none transition"
              >
                <motion.span
                  animate={{
                    color: star <= (hoveredRating || rating) ? '#9b7d9f' : '#e0e0e0',
                    fontSize: star <= (hoveredRating || rating) ? '2rem' : '1.5rem',
                  }}
                  transition={{ duration: 0.2 }}
                  className="text-4xl cursor-pointer"
                >
                  ★
                </motion.span>
              </motion.button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {rating === 1 && 'Poor'}
            {rating === 2 && 'Fair'}
            {rating === 3 && 'Good'}
            {rating === 4 && 'Very Good'}
            {rating === 5 && 'Excellent'}
          </p>
        </div>

        {/* Name */}
        <div>
          <label className="block font-semibold text-dark mb-2">Your Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-3 border-2 border-secondary rounded-lg focus:border-primary outline-none transition"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold text-dark mb-2">Your Email</label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border-2 border-secondary rounded-lg focus:border-primary outline-none transition"
          />
        </div>

        {/* Review Title */}
        <div>
          <label className="block font-semibold text-dark mb-2">Review Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Beautiful and comfortable"
            className="w-full px-4 py-3 border-2 border-secondary rounded-lg focus:border-primary outline-none transition"
          />
        </div>

        {/* Review Comment */}
        <div>
          <label className="block font-semibold text-dark mb-2">Your Review</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this product..."
            rows="5"
            className="w-full px-4 py-3 border-2 border-secondary rounded-lg focus:border-primary outline-none transition resize-none"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </motion.button>
      </form>
    </motion.div>
  );
}

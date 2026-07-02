import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const categories = ['all', 'hijabs', 'abayas'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } 

    setFilteredProducts(filtered);
  }, [selectedCategory, sortBy, products]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-32 pb-16 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-serif text-dark mb-4"
        >
          Our Collection
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-xl text-gray-600 max-w-2xl mx-auto px-4"
        >
          Discover our curated selection of premium hijabs and abayas
        </motion.p>
      </motion.section>

      {/* Modern Filter Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="px-4 md:px-8 py-12 border-b-2 border-secondary border-opacity-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-6">
            {/* Dropdowns Row */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Category Dropdown */}
              <div className="relative w-full md:w-auto">
                <motion.button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-64 px-6 py-3 bg-white border-2 border-primary rounded-lg font-semibold text-dark hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-between shadow-sm hover:shadow-md"
                >
                  <span>
                    {selectedCategory === 'all'
                      ? 'All Products'
                      : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
                  </span>
                  <motion.span
                    animate={{ rotate: isCategoryOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-2"
                  >
                    ▼
                  </motion.span>
                </motion.button>

                {/* Category Menu */}
                <motion.div
                  initial={{ opacity: 0, y: -10, pointerEvents: 'none' }}
                  animate={{
                    opacity: isCategoryOpen ? 1 : 0,
                    y: isCategoryOpen ? 0 : -10,
                    pointerEvents: isCategoryOpen ? 'auto' : 'none',
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-primary rounded-lg shadow-lg z-50"
                >
                  {categories.map((cat) => (
                    <motion.button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsCategoryOpen(false);
                      }}
                      whileHover={{ backgroundColor: '#f5f3f7' }}
                      className={`w-full text-left px-6 py-3 font-semibold transition-colors ${
                        selectedCategory === cat
                          ? 'bg-primary text-white'
                          : 'text-dark'
                      }`}
                    >
                      {cat === 'all'
                        ? 'All Products'
                        : cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </motion.button>
                  ))}
                </motion.div>
              </div>

              {/* Sort Dropdown */}
              <div className="relative w-full md:w-auto">
                <motion.button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full md:w-64 px-6 py-3 bg-white border-2 border-secondary rounded-lg font-semibold text-dark hover:bg-secondary hover:text-white transition-all duration-300 flex items-center justify-between shadow-sm hover:shadow-md"
                >
                  <span>
                    {sortBy === 'featured'
                      ? 'Featured'
                      : sortBy === 'price-low'
                      ? 'Price: Low to High'
                      : 'Price: High to Low'}
                  </span>
                  <motion.span
                    animate={{ rotate: isSortOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-2"
                  >
                    ▼
                  </motion.span>
                </motion.button>

                {/* Sort Menu */}
                <motion.div
                  initial={{ opacity: 0, y: -10, pointerEvents: 'none' }}
                  animate={{
                    opacity: isSortOpen ? 1 : 0,
                    y: isSortOpen ? 0 : -10,
                    pointerEvents: isSortOpen ? 'auto' : 'none',
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-2 bg-white border-2 border-secondary rounded-lg shadow-lg z-50"
                >
                  {[
                    { value: 'featured', label: 'Featured' },
                    { value: 'price-low', label: 'Price: Low to High' },
                    { value: 'price-high', label: 'Price: High to Low' },
                  ].map((option) => (
                    <motion.button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setIsSortOpen(false);
                      }}
                      whileHover={{ backgroundColor: '#f5f3f7' }}
                      className={`w-full text-left px-6 py-3 font-semibold transition-colors whitespace-nowrap ${
                        sortBy === option.value
                          ? 'bg-secondary text-white'
                          : 'text-dark'
                      }`}
                    >
                      {option.label}
                    </motion.button>
                  ))}
                </motion.div>
              </div>

              {/* Results Count */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gray-600 font-semibold text-center md:text-right"
              >
                <span className="text-primary font-bold text-lg">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </motion.p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Products Grid */}
      <section className="px-4 md:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center items-center min-h-96">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
              />
            </div>
          ) : filteredProducts.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div key={product._id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-600 font-semibold mb-6">
                No products found in this category
              </p>
              <motion.button
                onClick={() => {
                  setSelectedCategory('all');
                  setSortBy('featured');
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
              >
                View All Products
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

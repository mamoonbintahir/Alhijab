import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent overflow-hidden" style={{ backgroundImage: 'url(/images/about-bg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        {/* Animated Background */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0 opacity-10 pointer-events-none"
        >
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </motion.div>

        <div className="container-max section-padding relative z-10 text-white text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-serif mb-6"
          >
            About AlHijab
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-2xl mx-auto"
          >
            Celebrating elegance, tradition, and contemporary style
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              variants={itemVariants}
              className="relative h-80 bg-gradient-to-br from-primary to-secondary rounded-xl overflow-hidden shadow-xl"
            >
              <motion.div
                animate={{
                  rotate: 360,
                  transition: {
                    duration: 4,
                    repeat: Infinity,
                  },
                }}
                className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary rounded-full"
              >
              </motion.div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="space-y-6"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl font-serif text-dark mb-4">Our Story</h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  AlHijab was founded with a passion for bringing elegant, high-quality Islamic modest fashion to the world. We believe that style and tradition go hand in hand, and every piece we offer is carefully curated to reflect both contemporary design and timeless elegance.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h3 className="text-2xl font-serif text-primary mb-2">Our Mission</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To empower women through fashion that celebrates their identity, culture, and personal style while maintaining the values of modesty and dignity.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-light">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-dark mb-4">Our Values</h2>
            <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent w-24 mx-auto"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                title: 'Quality',
                description: 'We source the finest materials and employ skilled artisans to create pieces that last.',
                icon: '✨',
              },
              {
                title: 'Authenticity',
                description: 'Every design honors cultural heritage while embracing modern aesthetics and innovation.',
                icon: '💎',
              },
              {
                title: 'Inclusivity',
                description: 'We celebrate diversity through an inclusive range of sizes, colors, and styles for everyone.',
                icon: '🌸',
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-serif text-dark mb-3">{value.title}</h3>
                <p className="text-gray-600 text-lg">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-dark mb-4">Why Choose AlHijab?</h2>
            <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent w-24 mx-auto"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto"
          >
            {[
              'Premium quality fabrics sourced globally',
              'Designs that honor tradition and modernity',
              'Fast and reliable shipping worldwide',
              'Exceptional customer service and support',
              'Sustainable and ethical practices',
              'Exclusive collections and limited editions',
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-light transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  ✓
                </div>
                <p className="text-lg text-gray-700">{feature}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-serif">Ready to Explore Our Collection?</h2>
            <p className="text-lg max-w-2xl mx-auto">
              Discover pieces that celebrate your unique style and values
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/shop"
                className="inline-block px-10 py-4 bg-white text-primary font-semibold rounded-lg hover:shadow-2xl transition-shadow duration-300"
              >
                Shop Now
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

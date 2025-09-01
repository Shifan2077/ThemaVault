
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {Star, ShoppingCart, Thermometer, Clock, Shield} from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'
import img from '../sample_img.jpeg'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const addItem = useCartStore(state => state.addItem)

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'personal', name: 'Personal' },
    { id: 'professional', name: 'Professional' },
    { id: 'industrial', name: 'Industrial' }
  ]

  const products = [
    {
      id: '1',
      name: 'ThermaVault Compact',
      category: 'personal',
      price: 299,
      originalPrice: 399,
      image: '../sample_img.jpeg',
      rating: 4.9,
      reviews: 127,
      features: ['500ml Capacity', '6-Day Retention', 'Portable Design'],
      sizes: ['Small', 'Medium']
    },
    {
      id: '2',
      name: 'ThermaVault Pro',
      category: 'professional',
      price: 599,
      originalPrice: 799,
      image: '../sample_img.jpeg',
      rating: 5.0,
      reviews: 89,
      features: ['2L Capacity', '6-Day Retention', 'Professional Grade'],
      sizes: ['Medium', 'Large']
    },
    {
      id: '3',
      name: 'ThermaVault Elite',
      category: 'professional',
      price: 899,
      originalPrice: 1199,
      image: '../sample_img.jpeg',
      rating: 4.8,
      reviews: 203,
      features: ['5L Capacity', '6-Day Retention', 'Elite Features'],
      sizes: ['Large', 'Extra Large']
    },
    {
      id: '4',
      name: 'ThermaVault Industrial',
      category: 'industrial',
      price: 1499,
      originalPrice: 1999,
      image: '../sample_img.jpeg',
      rating: 4.9,
      reviews: 156,
      features: ['20L Capacity', '6-Day Retention', 'Industrial Strength'],
      sizes: ['Extra Large', 'XXL']
    },
    {
      id: '5',
      name: 'ThermaVault Mini',
      category: 'personal',
      price: 199,
      originalPrice: 249,
      image: '../sample_img.jpeg',
      rating: 4.7,
      reviews: 94,
      features: ['250ml Capacity', '6-Day Retention', 'Ultra Compact'],
      sizes: ['Mini', 'Small']
    },
    {
      id: '6',
      name: 'ThermaVault Max',
      category: 'industrial',
      price: 2299,
      originalPrice: 2899,
      image: '../sample_img.jpeg',
      rating: 5.0,
      reviews: 67,
      features: ['50L Capacity', '6-Day Retention', 'Maximum Performance'],
      sizes: ['XXL', 'XXXL']
    }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

  const handleAddToCart = (product: typeof products[0], size: string) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size
    })
    toast.success(`${product.name} (${size}) added to cart!`)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Container Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our complete range of ThermaVault containers, each engineered for 
            6-day temperature perfection
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={img}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Save ${product.originalPrice - product.price}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center mb-4">
                  <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                  <span className="text-lg text-gray-500 line-through ml-2">
                    ${product.originalPrice}
                  </span>
                </div>

                {/* Size Selection & Add to Cart */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => handleAddToCart(product, size)}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                      >
                        Add {size}
                      </button>
                    ))}
                  </div>
                  
                  <Link
                    to={`/product/${product.id}`}
                    className="block w-full text-center border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why ThermaVault Technology?
            </h2>
            <p className="text-lg text-gray-600">
              Revolutionary science meets practical engineering
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Thermometer className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Precision Control</h3>
              <p className="text-gray-600">
                Maintains temperature within ±0.5°C for the entire 6-day period
              </p>
            </div>
            
            <div className="text-center">
              <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">144-Hour Guarantee</h3>
              <p className="text-gray-600">
                Scientifically tested and verified 6-day temperature retention
              </p>
            </div>
            
            <div className="text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lifetime Warranty</h3>
              <p className="text-gray-600">
                Confidence in our technology backed by lifetime protection
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Products

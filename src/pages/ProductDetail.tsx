import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {Star, ShoppingCart, Truck, Shield, ArrowLeft, Plus, Minus, Thermometer, Clock, Award} from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'
import img from '../sample_img.jpeg'

const ProductDetail = () => {
  const { id } = useParams()
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore(state => state.addItem)

  // Mock product data - in real app, this would come from API
  const product = {
    id: id || '1',
    name: 'ThermaVault Pro',
    price: 599,
    originalPrice: 799,
    rating: 5.0,
    reviews: 89,
    description: 'The ThermaVault Pro represents the pinnacle of temperature retention technology. Engineered with aerospace-grade materials and revolutionary insulation science, it maintains precise temperatures for 6 full days without any external power source.',
    features: [
      '6-Day Temperature Retention Guarantee',
      'Aerospace-Grade Insulation Materials',
      'Zero Energy Consumption Required',
      'Precision Temperature Control (±0.5°C)',
      'Lifetime Warranty Included',
      'FDA Approved Food-Safe Materials'
    ],
    specifications: {
      'Capacity': '2 Liters',
      'Temperature Range': '-40°C to +100°C',
      'Retention Time': '144 Hours (6 Days)',
      'Material': 'Aerospace-Grade Composite',
      'Weight': '1.2 kg',
      'Dimensions': '25cm x 15cm x 15cm'
    },
    sizes: [
      { name: 'Medium', capacity: '2L', price: 599 },
      { name: 'Large', capacity: '3.5L', price: 699 },
      { name: 'Extra Large', capacity: '5L', price: 799 }
    ],
    images: [
      img,
      img,
      img,
      img
    ]
  }

  const reviews = [
    {
      name: 'Dr. Sarah Chen',
      rating: 5,
      date: '2024-01-15',
      comment: 'Absolutely incredible! Kept my research samples at exactly -20°C for the entire week-long expedition. This technology is revolutionary.',
      verified: true
    },
    {
      name: 'Marcus Rodriguez',
      rating: 5,
      date: '2024-01-10',
      comment: 'Game-changer for my catering business. Hot food stayed perfect for 6 days during our remote event. Clients were amazed!',
      verified: true
    },
    {
      name: 'Emily Watson',
      rating: 5,
      date: '2024-01-08',
      comment: 'Essential for transporting temperature-sensitive medications. Absolutely reliable and worth every penny.',
      verified: true
    }
  ]

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size')
      return
    }

    const selectedSizeData = product.sizes.find(size => size.name === selectedSize)
    if (!selectedSizeData) return

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: `${product.name} (${selectedSizeData.capacity})`,
        price: selectedSizeData.price,
        image: img, // Using the single imported image
        size: selectedSize
      })
    }

    toast.success(`${quantity}x ${product.name} (${selectedSize}) added to cart!`)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-2 text-sm text-gray-600 mb-8"
        >
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-600">Products</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={img}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                {[...Array(4)].map((_, index) => (
                  <div
                    key={index}
                    className={`relative overflow-hidden rounded-lg ${index === 0 ? 'ring-2 ring-blue-500' : ''}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-20 object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-lg text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center mb-6">
                <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                <span className="text-2xl text-gray-500 line-through ml-3">
                  ${product.originalPrice}
                </span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold ml-4">
                  Save ${product.originalPrice - product.price}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>

            {/* Key Features */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
              <div className="grid grid-cols-1 gap-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Select Size</h3>
              <div className="grid grid-cols-1 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size.name}
                    onClick={() => setSelectedSize(size.name)}
                    className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                      selectedSize === size.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-semibold text-gray-900">{size.name}</span>
                        <span className="text-gray-600 ml-2">({size.capacity})</span>
                      </div>
                      <span className="font-bold text-gray-900">${size.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </button>

            {/* Guarantees */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Lifetime Warranty</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">NASA Approved</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-700">{key}</span>
                <span className="text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-8 shadow-lg mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          <div className="space-y-6">
            {reviews.map((review, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <div className="flex items-center mt-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      {review.verified && (
                        <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProductDetail
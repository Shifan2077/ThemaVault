
import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {Star, ShoppingCart, Truck, Shield, ArrowLeft, Plus, Minus, Thermometer, Clock, Award} from 'lucide-react'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const addItem = useCartStore(state => state.addItem)

  // Product data for the four specified models
  const products = {
    '1': {
      id: '1',
      name: 'Tbox Mini',
      price: 12000,
      originalPrice: 15000,
      rating: 4.7,
      reviews: 94,
      description: 'The Tbox Mini is perfect for personal use. Despite its compact size, it delivers the same revolutionary 6-day temperature retention technology in an ultra-portable design.',
      features: [
        '6-Day Temperature Retention Guarantee',
        'Ultra-Compact Portable Design',
        'Zero Energy Consumption Required',
        'Precision Temperature Control (±0.5°C)',
        'Lifetime Warranty Included',
        'FDA Approved Food-Safe Materials'
      ],
      specifications: {
        'Capacity': '250ml',
        'Temperature Range': '-40°C to +100°C',
        'Retention Time': '144 Hours (6 Days)',
        'Material': 'Aerospace-Grade Composite',
        'Weight': '0.3 kg',
        'Dimensions': '12cm x 8cm x 8cm'
      },
      sizes: [
        { name: 'Mini', capacity: '250ml', price: 12000 },
        { name: 'Small', capacity: '500ml', price: 13000 }
      ],
      images: [
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg'
      ]
    },
    '2': {
      id: '2',
      name: 'Tbox Elite',
      price: 15000,
      originalPrice: 18000,
      rating: 5.0,
      reviews: 67,
      description: 'The Tbox Max delivers maximum performance with its large capacity while maintaining our signature 6-day temperature retention. Perfect for professional and extended use.',
      features: [
        '6-Day Temperature Retention Guarantee',
        'Maximum Capacity Design',
        'Zero Energy Consumption Required',
        'Precision Temperature Control (±0.5°C)',
        'Lifetime Warranty Included',
        'FDA Approved Food-Safe Materials'
      ],
      specifications: {
        'Capacity': '50 Liters',
        'Temperature Range': '-40°C to +100°C',
        'Retention Time': '144 Hours (6 Days)',
        'Material': 'Aerospace-Grade Composite',
        'Weight': '8.5 kg',
        'Dimensions': '60cm x 40cm x 30cm'
      },
      sizes: [
        { name: 'Large', capacity: '50L', price: 15000 },
        { name: 'Extra Large', capacity: '75L', price: 17000 }
      ],
      images: [
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg'
      ]
    },
    '3': {
      id: '3',
      name: 'Tbox Industrial',
      price: 20000,
      originalPrice: 25000,
      rating: 4.9,
      reviews: 156,
      description: 'The Tbox Industrial is built for demanding industrial applications. With enhanced durability and industrial-strength construction, it maintains perfect temperatures for 6 days in the harshest environments.',
      features: [
        '6-Day Temperature Retention Guarantee',
        'Industrial-Strength Construction',
        'Zero Energy Consumption Required',
        'Precision Temperature Control (±0.5°C)',
        'Lifetime Warranty Included',
        'FDA Approved Food-Safe Materials'
      ],
      specifications: {
        'Capacity': '20 Liters',
        'Temperature Range': '-40°C to +100°C',
        'Retention Time': '144 Hours (6 Days)',
        'Material': 'Military-Grade Composite',
        'Weight': '4.2 kg',
        'Dimensions': '45cm x 30cm x 25cm'
      },
      sizes: [
        { name: 'Extra Large', capacity: '20L', price: 20000 },
        { name: 'XXL', capacity: '30L', price: 22000 }
      ],
      images: [
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg'
      ]
    },
    '4': {
      id: '4',
      name: 'Tbox Max',
      price: 25000,
      originalPrice: 30000,
      rating: 4.8,
      reviews: 203,
      description: 'The Tbox Elite represents the pinnacle of temperature retention technology. With elite features and premium construction, it delivers unmatched performance for the most demanding applications.',
      features: [
        '6-Day Temperature Retention Guarantee',
        'Elite Premium Features',
        'Zero Energy Consumption Required',
        'Precision Temperature Control (±0.5°C)',
        'Lifetime Warranty Included',
        'FDA Approved Food-Safe Materials'
      ],
      specifications: {
        'Capacity': '5 Liters',
        'Temperature Range': '-40°C to +100°C',
        'Retention Time': '144 Hours (6 Days)',
        'Material': 'Premium Aerospace Composite',
        'Weight': '2.1 kg',
        'Dimensions': '35cm x 25cm x 20cm'
      },
      sizes: [
        { name: 'Medium', capacity: '5L', price: 25000 },
        { name: 'Large', capacity: '8L', price: 27000 }
      ],
      images: [
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg',
        '/src/assets/sample_img.jpeg'
      ]
    }
  }

  const product = products[id as keyof typeof products] || products['1']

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
        image: product.images[0],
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
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative overflow-hidden rounded-lg ${
                      selectedImage === index ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-20 object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </button>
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
                <span className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                <span className="text-2xl text-gray-500 line-through ml-3">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold ml-4">
                  Save ₹{(product.originalPrice - product.price).toLocaleString()}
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
                      <span className="font-bold text-gray-900">₹{size.price.toLocaleString()}</span>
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

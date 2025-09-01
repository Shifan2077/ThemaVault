
import React from 'react'
import { motion } from 'framer-motion'
import {Thermometer, Clock, Shield, Zap, Snowflake, Flame, Award, CheckCircle} from 'lucide-react'

const Technology = () => {
  const features = [
    {
      icon: <Thermometer className="h-8 w-8" />,
      title: "Advanced Thermal Core",
      description: "Triple-layer vacuum insulation with aerogel technology maintains temperature for up to 6 days"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "6-Day Retention",
      description: "Scientifically tested to maintain temperature within 2°C for 144 hours continuously"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Leak-Proof Design",
      description: "Military-grade sealing technology ensures zero temperature loss through air gaps"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Rapid Response",
      description: "Reaches optimal insulation performance within 30 minutes of sealing"
    }
  ]

  const testResults = [
    { temperature: "Hot Beverages", retention: "98%", duration: "144 hours", color: "from-red-500 to-orange-500" },
    { temperature: "Cold Drinks", retention: "96%", duration: "144 hours", color: "from-blue-500 to-cyan-500" },
    { temperature: "Frozen Items", retention: "94%", duration: "144 hours", color: "from-purple-500 to-blue-500" },
    { temperature: "Room Temperature", retention: "99%", duration: "168 hours", color: "from-green-500 to-emerald-500" }
  ]

  const innovations = [
    "NASA-grade aerogel insulation",
    "Vacuum-sealed chamber technology",
    "Smart temperature sensors",
    "Antimicrobial interior coating",
    "Impact-resistant exterior shell",
    "Eco-friendly materials"
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-24">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
              Revolutionary Technology
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Discover the science behind our groundbreaking 6-day temperature retention system
            </p>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Snowflake className="h-16 w-16 text-blue-300 animate-spin" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <Flame className="h-16 w-16 text-orange-300 animate-pulse" />
        </div>
      </section>

      {/* Core Technology Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Advanced Insulation Technology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our patented thermal retention system combines cutting-edge materials with precision engineering
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Test Results */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Laboratory Test Results</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rigorous testing confirms our containers maintain optimal temperatures for up to 6 days
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testResults.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${result.color} rounded-full mb-4`}></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{result.temperature}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Retention:</span>
                    <span className="font-semibold text-green-600">{result.retention}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold text-blue-600">{result.duration}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Innovation at Every Layer</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our containers feature a revolutionary multi-layer design that pushes the boundaries 
                of thermal science. Each component is engineered for maximum efficiency and durability.
              </p>
              
              <div className="space-y-4">
                {innovations.map((innovation, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="text-gray-700 font-medium">{innovation}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                <Award className="h-12 w-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Award-Winning Design</h3>
                <p className="text-blue-100 mb-6">
                  Recognized by international engineering societies for breakthrough innovation 
                  in thermal insulation technology.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold">6</div>
                    <div className="text-sm text-blue-200">Days Retention</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold">98%</div>
                    <div className="text-sm text-blue-200">Efficiency</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Experience the Technology</h2>
            <p className="text-xl text-gray-300 mb-8">
              See our revolutionary insulation technology in action with our premium container collection
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300"
              onClick={() => window.location.href = '/products'}
            >
              Shop Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Technology

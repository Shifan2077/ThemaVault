
import React, { useState } from 'react'
import {Truck, Clock, MapPin, Shield, Package, CreditCard, Star, Zap, Gift, Crown} from 'lucide-react'

const ShippingInfo: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('')
  const [activeTab, setActiveTab] = useState('standard')

  const expressCities = [
    'Mumbai', 'Delhi NCR', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'
  ]

  const shippingOptions = {
    standard: {
      icon: Truck,
      title: 'Premium Standard Delivery',
      time: '3-5 business days',
      description: 'Reliable delivery with premium packaging and tracking',
      features: ['Free for orders above ₹2,000', 'Premium packaging', 'Real-time tracking', 'Insurance included'],
      color: 'green'
    },
    express: {
      icon: Zap,
      title: 'Express Premium Delivery',
      time: '1-2 business days',
      description: 'Lightning-fast delivery for urgent orders',
      features: ['₹200 additional charge', 'Priority handling', 'Same-day dispatch', 'White-glove service'],
      color: 'blue'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 via-emerald-600 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 to-emerald-800/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Truck className="h-20 w-20 text-yellow-300" />
                <Crown className="h-8 w-8 text-yellow-400 absolute -top-2 -right-2 animate-bounce" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
              Premium Shipping Experience
            </h1>
            <p className="text-2xl text-green-100 max-w-4xl mx-auto leading-relaxed">
              Fast, secure, and luxurious delivery across India with white-glove service
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Interactive Shipping Options */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Choose Your Premium Delivery</h2>
          
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-2xl p-2 flex">
              {Object.entries(shippingOptions).map(([key, option]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    activeTab === key
                      ? 'bg-white shadow-lg text-gray-900 transform scale-105'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <option.icon className="h-6 w-6 inline mr-2" />
                  {option.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {Object.entries(shippingOptions).map(([key, option]) => (
              <div
                key={key}
                className={`transition-all duration-500 ${
                  activeTab === key ? 'opacity-100 scale-100' : 'opacity-50 scale-95'
                }`}
              >
                <div className={`bg-gradient-to-r from-${option.color}-50 to-${option.color}-100 rounded-2xl p-8 border-2 border-${option.color}-200 hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center mb-6">
                    <div className={`bg-gradient-to-r from-${option.color}-500 to-${option.color}-600 p-4 rounded-2xl mr-4`}>
                      <option.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{option.title}</h3>
                      <p className={`text-${option.color}-600 font-semibold text-lg`}>{option.time}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-lg mb-6">{option.description}</p>
                  
                  <ul className="space-y-3">
                    {option.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <Star className={`h-5 w-5 text-${option.color}-600 mr-3`} />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Pricing Table */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Transparent Premium Pricing</h2>
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <th className="text-left py-6 px-8 font-bold text-gray-900 text-xl">Order Value</th>
                  <th className="text-left py-6 px-8 font-bold text-gray-900 text-xl">Standard Delivery</th>
                  <th className="text-left py-6 px-8 font-bold text-gray-900 text-xl">Express Delivery</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { range: 'Below ₹1,000', standard: '₹150', express: '₹350', highlight: false },
                  { range: '₹1,000 - ₹1,999', standard: '₹100', express: '₹300', highlight: false },
                  { range: '₹2,000 and above', standard: 'FREE', express: '₹200', highlight: true }
                ].map((row, index) => (
                  <tr key={index} className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${row.highlight ? 'bg-green-50' : ''}`}>
                    <td className="py-6 px-8 text-gray-700 text-lg font-medium">{row.range}</td>
                    <td className={`py-6 px-8 text-lg font-semibold ${row.standard === 'FREE' ? 'text-green-600' : 'text-gray-700'}`}>
                      {row.standard === 'FREE' && <Gift className="h-5 w-5 inline mr-2" />}
                      {row.standard}
                    </td>
                    <td className="py-6 px-8 text-gray-700 text-lg font-medium">{row.express}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive Delivery Areas */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Premium Delivery Coverage</h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Zap className="h-8 w-8 text-blue-600 mr-3" />
                Express Delivery Cities
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {expressCities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`p-4 rounded-xl text-left transition-all duration-300 ${
                      selectedCity === city
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                        : 'bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    <MapPin className="h-5 w-5 inline mr-2" />
                    {city}
                  </button>
                ))}
              </div>
              
              {selectedCity && (
                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-6 animate-fadeIn">
                  <h4 className="font-bold text-blue-900 mb-2">Express Delivery in {selectedCity}</h4>
                  <p className="text-blue-800">
                    Premium 1-2 day delivery with same-day dispatch and white-glove service available.
                  </p>
                </div>
              )}
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Truck className="h-8 w-8 text-green-600 mr-3" />
                Standard Delivery Coverage
              </h3>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
                <p className="text-gray-700 mb-6 text-lg">
                  Available across all serviceable pin codes in India with premium packaging and tracking.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-6 w-6 text-green-600 mr-3" />
                    <span className="text-gray-700 font-medium">500+ cities covered</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="h-6 w-6 text-green-600 mr-3" />
                    <span className="text-gray-700 font-medium">Insurance included</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-6 w-6 text-green-600 mr-3" />
                    <span className="text-gray-700 font-medium">Real-time tracking</span>
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
                  <p className="text-blue-800 text-sm">
                    <strong>Note:</strong> Remote areas may require additional 1-2 business days for premium delivery service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Packaging & Security */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100">
          <div className="flex items-center mb-8 justify-center">
            <Shield className="h-10 w-10 text-green-600 mr-4" />
            <h2 className="text-4xl font-bold text-gray-900">Premium Packaging & Security</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Package className="h-8 w-8 text-indigo-600 mr-3" />
                Luxury Packaging
              </h3>
              <div className="space-y-4">
                {[
                  { icon: "🌿", text: "Eco-luxury packaging materials" },
                  { icon: "🛡️", text: "Multi-layer protection for premium items" },
                  { icon: "🔒", text: "Tamper-evident premium sealing" },
                  { icon: "☔", text: "Weather-resistant outer packaging" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center group hover:bg-indigo-50 p-4 rounded-xl transition-all duration-300">
                    <span className="text-2xl mr-4">{item.icon}</span>
                    <span className="text-gray-700 text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Shield className="h-8 w-8 text-green-600 mr-3" />
                Security Features
              </h3>
              <div className="space-y-4">
                {[
                  { icon: "📱", text: "Real-time GPS tracking updates" },
                  { icon: "📧", text: "Instant SMS and email notifications" },
                  { icon: "✍️", text: "Signature required for secure delivery" },
                  { icon: "🛡️", text: "Comprehensive insurance coverage" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center group hover:bg-green-50 p-4 rounded-xl transition-all duration-300">
                    <span className="text-2xl mr-4">{item.icon}</span>
                    <span className="text-gray-700 text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Premium Order Processing Timeline */}
        <div className="bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-900 rounded-3xl p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>
          <div className="relative">
            <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
              Premium Order Processing Timeline
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "1",
                  title: "Instant Confirmation",
                  description: "Within 5 minutes of payment",
                  icon: "⚡",
                  color: "green"
                },
                {
                  step: "2", 
                  title: "Quality Processing",
                  description: "1-2 business days for quality checks",
                  icon: "🔍",
                  color: "blue"
                },
                {
                  step: "3",
                  title: "Premium Dispatch",
                  description: "Tracking details shared instantly",
                  icon: "🚀",
                  color: "purple"
                },
                {
                  step: "4",
                  title: "White-Glove Delivery",
                  description: "Based on selected premium option",
                  icon: "🎁",
                  color: "yellow"
                }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className={`w-20 h-20 bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <span className="text-3xl">{item.icon}</span>
                  </div>
                  <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-indigo-200">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style >{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}

export default ShippingInfo

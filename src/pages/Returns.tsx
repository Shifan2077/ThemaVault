
import React, { useState } from 'react'
import {RotateCcw, CheckCircle, XCircle, Clock, Package, CreditCard, ArrowRight, Star, Gift, Zap} from 'lucide-react'

const Returns: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1)

  const returnSteps = [
    {
      id: 1,
      title: "Contact Premium Support",
      description: "Email us at returns@insulatedshop.com or call our dedicated support team",
      icon: "📞",
      detail: "Our premium support team will guide you through the return process with personalized assistance."
    },
    {
      id: 2,
      title: "Receive Premium Return Label",
      description: "We'll email you a prepaid premium return shipping label",
      icon: "📧",
      detail: "Complimentary premium shipping label with tracking and insurance included."
    },
    {
      id: 3,
      title: "Secure Packaging & Ship",
      description: "Pack the item securely and drop it off at any premium courier location",
      icon: "📦",
      detail: "Use our premium packaging guidelines for safe transport of your luxury container."
    },
    {
      id: 4,
      title: "Instant Refund Processing",
      description: "Receive your refund within 5-7 business days after we receive the item",
      icon: "💳",
      detail: "Fast-track processing with priority handling for all premium returns."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 to-pink-800/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <RotateCcw className="h-20 w-20 text-yellow-300" />
                <Star className="h-8 w-8 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
              Hassle-Free Premium Returns
            </h1>
            <p className="text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
              30-day satisfaction guarantee with complimentary return shipping and instant refunds
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Return Policy Overview */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -translate-y-20 translate-x-20"></div>
          <div className="relative">
            <div className="flex items-center mb-8">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 rounded-2xl mr-6">
                <Gift className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">30-Day Premium Return Policy</h2>
                <p className="text-xl text-gray-600">Your satisfaction is our absolute priority</p>
              </div>
            </div>
            
            <p className="text-gray-700 text-xl leading-relaxed mb-8">
              We stand behind the exceptional quality of our premium insulated containers. If you're not completely satisfied with your purchase, 
              you can return it within 30 days of delivery for a full refund, exchange, or upgrade with our complimentary premium service.
            </p>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-2xl p-8">
              <div className="flex items-center mb-4">
                <Zap className="h-8 w-8 text-purple-600 mr-3" />
                <h3 className="font-bold text-purple-900 text-xl">Our Premium Promise</h3>
              </div>
              <p className="text-purple-800 text-lg">
                If your container doesn't maintain temperature for 6 days as promised, we'll provide an immediate full refund, 
                replacement, or upgrade to a higher model - your choice, no questions asked.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Return Conditions */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">
            <div className="flex items-center mb-8">
              <CheckCircle className="h-10 w-10 text-green-600 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Eligible for Return</h2>
            </div>
            <div className="space-y-4">
              {[
                { text: "Unused items in pristine original condition", icon: "✨" },
                { text: "All original premium packaging and accessories", icon: "📦" },
                { text: "Defective or damaged items upon arrival", icon: "🛡️" },
                { text: "Items not meeting our performance claims", icon: "⚡" },
                { text: "Wrong item delivered by our team", icon: "🔄" },
                { text: "Change of mind within 30 days", icon: "💭" }
              ].map((item, index) => (
                <div key={index} className="flex items-start group hover:bg-green-50 p-4 rounded-xl transition-all duration-300">
                  <div className="text-2xl mr-4">{item.icon}</div>
                  <div>
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 inline group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">
            <div className="flex items-center mb-8">
              <XCircle className="h-10 w-10 text-red-600 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Not Eligible for Return</h2>
            </div>
            <div className="space-y-4">
              {[
                { text: "Items damaged due to misuse or negligence", icon: "⚠️" },
                { text: "Items with permanent stains or odors", icon: "🚫" },
                { text: "Items returned after 30-day period", icon: "📅" },
                { text: "Items without original premium packaging", icon: "📦" },
                { text: "Personalized or custom-engraved items", icon: "✍️" },
                { text: "Items showing excessive wear", icon: "👎" }
              ].map((item, index) => (
                <div key={index} className="flex items-start group hover:bg-red-50 p-4 rounded-xl transition-all duration-300">
                  <div className="text-2xl mr-4">{item.icon}</div>
                  <div>
                    <XCircle className="h-6 w-6 text-red-600 mr-3 inline group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Return Process */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 overflow-hidden">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Premium Return Process</h2>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {returnSteps.map((step, index) => (
              <div
                key={step.id}
                className={`text-center cursor-pointer transition-all duration-300 ${
                  activeStep === step.id ? 'transform scale-105' : 'hover:scale-105'
                }`}
                onClick={() => setActiveStep(step.id)}
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 ${
                  activeStep === step.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 shadow-xl'
                    : 'bg-gray-100 hover:bg-purple-100'
                }`}>
                  <span className="text-4xl">{step.icon}</span>
                </div>
                <h3 className={`font-bold mb-3 text-lg transition-colors ${
                  activeStep === step.id ? 'text-purple-600' : 'text-gray-900'
                }`}>
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200">
            <h4 className="text-2xl font-bold text-purple-900 mb-4">
              Step {activeStep}: {returnSteps[activeStep - 1].title}
            </h4>
            <p className="text-purple-800 text-lg">
              {returnSteps[activeStep - 1].detail}
            </p>
          </div>
        </div>

        {/* Premium Refund Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl shadow-2xl p-10">
            <div className="flex items-center mb-8">
              <CreditCard className="h-10 w-10 text-blue-600 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Refund Timeline</h2>
            </div>
            <div className="space-y-6">
              {[
                {
                  icon: Clock,
                  title: "Processing: 1-2 business days",
                  description: "After we receive your returned item",
                  color: "blue"
                },
                {
                  icon: CreditCard,
                  title: "Bank Transfer: 3-5 business days",
                  description: "For credit/debit card payments",
                  color: "green"
                },
                {
                  icon: Zap,
                  title: "UPI/Wallet: Same day",
                  description: "For digital payment methods",
                  color: "purple"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-center group hover:bg-gray-50 p-4 rounded-xl transition-all duration-300">
                  <div className={`bg-${item.color}-100 p-3 rounded-full mr-6 group-hover:scale-110 transition-transform`}>
                    <item.icon className={`h-6 w-6 text-${item.color}-600`} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">{item.title}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10">
            <div className="flex items-center mb-8">
              <Package className="h-10 w-10 text-green-600 mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Exchange Policy</h2>
            </div>
            <div className="space-y-6">
              <p className="text-gray-700 text-lg">
                Want a different size or model? We offer complimentary exchanges within 30 days with premium benefits.
              </p>
              {[
                "Same or higher value items with instant processing",
                "Pay difference for premium upgrades",
                "Complimentary return and delivery shipping",
                "Priority processing with 24-hour turnaround"
              ].map((item, index) => (
                <div key={index} className="flex items-start group">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-1 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-700 text-lg">{item}</span>
                </div>
              ))}
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mt-6">
                <h4 className="font-bold text-green-900 mb-2">Premium Exchange Benefit</h4>
                <p className="text-green-800">
                  Free upgrade to next model if your current size is out of stock!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Contact Section */}
        <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 rounded-3xl shadow-2xl p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
          <div className="relative">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-white to-purple-100 bg-clip-text text-transparent">
              Premium Return Support
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "📧",
                  title: "Email Support",
                  contact: "returns@insulatedshop.com",
                  detail: "Premium response within 1 hour",
                  color: "blue"
                },
                {
                  icon: "📞",
                  title: "Phone Support", 
                  contact: "+91 12345 67890",
                  detail: "Mon-Sat, 9 AM - 6 PM",
                  color: "green"
                },
                {
                  icon: "💬",
                  title: "Live Chat",
                  contact: "Available on website",
                  detail: "Instant premium support",
                  color: "purple"
                }
              ].map((item, index) => (
                <div key={index} className="group">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 text-center">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                    <p className="text-purple-200 mb-2 text-lg">{item.contact}</p>
                    <p className="text-purple-300 text-sm">{item.detail}</p>
                  </div>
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

export default Returns

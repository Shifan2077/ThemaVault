
import React, { useState } from 'react'
import {ChevronDown, ChevronUp, Search, MessageCircle, Phone, Mail, Sparkles} from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqData: FAQItem[] = [
  {
    question: "How do your containers keep contents warm/cold for 6 days?",
    answer: "Our containers use revolutionary vacuum insulation technology with multiple layers of reflective barriers and premium materials. The double-wall vacuum chamber eliminates heat transfer through conduction and convection, while our proprietary nano-coating reflects 99.8% of radiant heat. This breakthrough technology ensures your beverages maintain their ideal temperature for an unprecedented 6 full days.",
    category: "Technology"
  },
  {
    question: "What sizes are available and what are their capacities?",
    answer: "We offer four meticulously crafted models: Mini (500ml) for personal moments, Max (1L) for daily adventures, Industrial (2L) for sharing experiences, and Elite (3L) for extended journeys. Each size maintains the same exceptional 6-day thermal retention performance, ensuring consistent excellence regardless of capacity.",
    category: "Products"
  },
  {
    question: "Are the containers dishwasher safe?",
    answer: "Absolutely! All our containers are engineered to be dishwasher safe. However, we recommend gentle hand washing with our premium care kit to maintain the lustrous finish and extend the lifespan of the precision-engineered vacuum seal for optimal long-term performance.",
    category: "Care"
  },
  {
    question: "Can I put carbonated drinks in the containers?",
    answer: "Certainly! Our containers are specifically designed to handle carbonated beverages with ease. The precision-engineered lid maintains perfect carbonation while preserving temperature, ensuring your sparkling drinks remain effervescent and refreshing throughout the 6-day retention period.",
    category: "Usage"
  },
  {
    question: "What's the difference between the models?",
    answer: "While capacity varies, all models share our signature 6-day thermal retention, premium materials, and exceptional build quality. Choose based on your lifestyle: Mini for intimate moments, Max for daily hydration, Industrial for group experiences, and Elite for extended adventures. Each represents the pinnacle of insulation technology.",
    category: "Products"
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we provide premium delivery services throughout India with white-glove handling. We're actively expanding to international markets to bring our revolutionary technology worldwide. Subscribe to our newsletter for exclusive updates on global availability.",
    category: "Shipping"
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major payment methods including premium credit cards, UPI, net banking, and digital wallets. All transactions are secured with bank-grade encryption and processed through our trusted payment partners for your complete peace of mind.",
    category: "Payment"
  },
  {
    question: "How long is the warranty period?",
    answer: "Every container comes with our comprehensive 2-year warranty covering manufacturing excellence and thermal performance guarantee. This reflects our confidence in delivering products that exceed expectations and maintain their premium quality over time.",
    category: "Warranty"
  },
  {
    question: "Can I track my order?",
    answer: "Absolutely! Experience real-time tracking with instant notifications via email and SMS. Monitor your premium container's journey from our facility to your doorstep through our advanced tracking system, ensuring complete transparency and peace of mind.",
    category: "Shipping"
  },
  {
    question: "What if my container doesn't maintain temperature as promised?",
    answer: "We stand behind our 6-day performance guarantee with complete confidence. If your container doesn't meet our exceptional standards under normal use, we provide immediate replacement or full refund within 30 days - no questions asked. Your satisfaction is our commitment to excellence.",
    category: "Guarantee"
  }
]

const categories = ["All", "Technology", "Products", "Care", "Usage", "Shipping", "Payment", "Warranty", "Guarantee"]

const FAQItem: React.FC<{ item: FAQItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => (
  <div className={`border border-gray-200 rounded-2xl mb-6 overflow-hidden transition-all duration-300 hover:shadow-lg ${isOpen ? 'shadow-xl border-blue-300' : 'hover:border-gray-300'}`}>
    <button
      className="w-full px-8 py-6 text-left bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 focus:outline-none transition-all duration-300 flex justify-between items-center group"
      onClick={onClick}
    >
      <span className="font-semibold text-gray-900 text-lg group-hover:text-blue-900 transition-colors">{item.question}</span>
      <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
        {isOpen ? (
          <ChevronUp className="h-6 w-6 text-blue-600" />
        ) : (
          <ChevronDown className="h-6 w-6 text-gray-500 group-hover:text-blue-600" />
        )}
      </div>
    </button>
    {isOpen && (
      <div className="px-8 py-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-blue-100 animate-fadeIn">
        <p className="text-gray-700 leading-relaxed text-lg">{item.answer}</p>
      </div>
    )}
  </div>
)

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const filteredFAQs = faqData.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-purple-700/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Sparkles className="h-16 w-16 text-yellow-300 animate-pulse" />
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h1>
            <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Discover everything about our revolutionary 6-day thermal retention technology
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>

      {/* Search and Filter Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search your questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg transition-all"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openItems.includes(index)}
              onClick={() => toggleItem(index)}
            />
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-xl mb-4">No questions found matching your search.</div>
            <button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
              }}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Premium Contact Section */}
        <div className="mt-20 bg-gradient-to-r from-indigo-900 via-blue-900 to-purple-900 rounded-3xl shadow-2xl p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="relative text-center">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Still Have Questions?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Our premium support team is here to provide personalized assistance for your thermal container needs.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <Mail className="h-12 w-12 text-blue-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-xl mb-2">Email Support</h3>
                  <p className="text-blue-200 mb-3">support@tbox.com</p>
                  <p className="text-sm text-blue-300">Premium response within 2 hours</p>
                </div>
              </div>
              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <Phone className="h-12 w-12 text-green-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-xl mb-2">Phone Support</h3>
                  <p className="text-blue-200 mb-3">+91 93228 60625</p>
                  <p className="text-sm text-blue-300">Mon-Sat, 9 AM - 7 PM</p>
                </div>
              </div>
              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <MessageCircle className="h-12 w-12 text-purple-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-xl mb-2">Live Chat</h3>
                  <p className="text-blue-200 mb-3">Available on website</p>
                  <p className="text-sm text-blue-300">Instant premium support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style >{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default FAQ

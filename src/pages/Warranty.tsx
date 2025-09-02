
import React, { useState } from 'react'
import {Shield, Award, Wrench, FileText, CheckCircle, AlertTriangle, Star, Crown, Zap} from 'lucide-react'

const Warranty: React.FC = () => {
  const [activeTab, setActiveTab] = useState('coverage')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/90 to-purple-800/90"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Shield className="h-20 w-20 text-yellow-300" />
                <Crown className="h-8 w-8 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
              Premium Warranty Protection
            </h1>
            <p className="text-2xl text-indigo-100 max-w-4xl mx-auto leading-relaxed">
              Comprehensive 2-year coverage with performance guarantee for all our luxury insulated containers
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Premium Warranty Overview */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 mb-16 border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="relative">
            <div className="flex items-center mb-8">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 rounded-2xl mr-6">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">2-Year Premium Warranty</h2>
                <p className="text-xl text-gray-600">Excellence guaranteed, confidence delivered</p>
              </div>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <p className="text-gray-700 text-xl leading-relaxed mb-8">
                  Every premium insulated container comes with our comprehensive 2-year warranty that covers manufacturing excellence, 
                  thermal performance guarantee, and material integrity under normal use conditions. This is our commitment to delivering 
                  products that exceed your expectations.
                </p>
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8">
                  <div className="flex items-center mb-4">
                    <Zap className="h-8 w-8 text-indigo-600 mr-3" />
                    <h3 className="font-bold text-indigo-900 text-xl">6-Day Performance Guarantee</h3>
                  </div>
                  <p className="text-indigo-800 text-lg">
                    If your container fails to maintain temperature for 6 days under normal conditions, 
                    we'll replace it immediately with a premium upgrade at no additional cost.
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-2xl p-8">
                <h3 className="font-bold text-gray-900 mb-6 text-2xl flex items-center">
                  <Star className="h-8 w-8 text-yellow-500 mr-3" />
                  Premium Benefits
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-center group">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-4 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">Free repair or replacement with priority service</span>
                  </li>
                  <li className="flex items-center group">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-4 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">Complimentary premium shipping both ways</span>
                  </li>
                  <li className="flex items-center group">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-4 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">24/7 premium support access</span>
                  </li>
                  <li className="flex items-center group">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-4 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700 text-lg">Nationwide coverage with white-glove service</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tabs */}
        <div className="bg-white rounded-3xl shadow-2xl mb-16 overflow-hidden">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'coverage', label: 'What\'s Covered', icon: Award },
              { id: 'exclusions', label: 'Exclusions', icon: AlertTriangle },
              { id: 'process', label: 'Claim Process', icon: Wrench }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-8 py-6 text-center font-semibold text-lg transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="h-6 w-6 mx-auto mb-2" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-12">
            {activeTab === 'coverage' && (
              <div className="animate-fadeIn">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                  <Award className="h-8 w-8 text-green-600 mr-4" />
                  Comprehensive Coverage
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    {
                      title: "Manufacturing Excellence",
                      description: "Premium materials, precision workmanship, assembly perfection",
                      icon: "🏭"
                    },
                    {
                      title: "Thermal Performance",
                      description: "Guaranteed 6-day temperature retention under all conditions",
                      icon: "🌡️"
                    },
                    {
                      title: "Vacuum Seal Integrity",
                      description: "Advanced vacuum insulation system with lifetime performance",
                      icon: "🔒"
                    },
                    {
                      title: "Premium Components",
                      description: "Lids, caps, seals, and locking mechanisms built to last",
                      icon: "⚙️"
                    },
                    {
                      title: "Material Durability",
                      description: "Resistance to wear under normal premium use conditions",
                      icon: "💎"
                    },
                    {
                      title: "Performance Guarantee",
                      description: "Full replacement if thermal specs aren't met",
                      icon: "⚡"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <div className="text-3xl mb-4">{item.icon}</div>
                      <h4 className="font-bold text-gray-900 text-xl mb-3">{item.title}</h4>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'exclusions' && (
              <div className="animate-fadeIn">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                  <AlertTriangle className="h-8 w-8 text-red-600 mr-4" />
                  Coverage Exclusions
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    {
                      title: "Physical Damage",
                      description: "Drops, impacts, scratches, dents from misuse or accidents",
                      icon: "⚠️"
                    },
                    {
                      title: "Normal Wear",
                      description: "Gradual aesthetic changes from regular premium use",
                      icon: "📅"
                    },
                    {
                      title: "Misuse/Abuse",
                      description: "Use beyond intended purpose or extreme conditions",
                      icon: "🚫"
                    },
                    {
                      title: "Cosmetic Issues",
                      description: "Minor scratches or color changes that don't affect function",
                      icon: "🎨"
                    },
                    {
                      title: "Unauthorized Repairs",
                      description: "Damage from non-authorized service attempts",
                      icon: "🔧"
                    },
                    {
                      title: "Commercial Use",
                      description: "Heavy commercial or industrial usage beyond personal use",
                      icon: "🏢"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border border-red-200 hover:shadow-lg transition-all duration-300">
                      <div className="text-3xl mb-4">{item.icon}</div>
                      <h4 className="font-bold text-gray-900 text-xl mb-3">{item.title}</h4>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="animate-fadeIn">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                  <Wrench className="h-8 w-8 text-indigo-600 mr-4" />
                  Premium Claim Process
                </h3>
                <div className="grid md:grid-cols-5 gap-6">
                  {[
                    {
                      step: "1",
                      title: "Contact Premium Support",
                      description: "Email warranty@insulatedshop.com with order details",
                      color: "indigo"
                    },
                    {
                      step: "2", 
                      title: "Provide Documentation",
                      description: "Share photos and detailed issue description",
                      color: "blue"
                    },
                    {
                      step: "3",
                      title: "Expert Assessment", 
                      description: "Our specialists evaluate your warranty claim",
                      color: "purple"
                    },
                    {
                      step: "4",
                      title: "Premium Resolution",
                      description: "Repair, replacement, or upgrade as appropriate", 
                      color: "green"
                    },
                    {
                      step: "5",
                      title: "White-Glove Delivery",
                      description: "Complimentary premium shipping for replacements",
                      color: "yellow"
                    }
                  ].map((item, index) => (
                    <div key={index} className="text-center group">
                      <div className={`w-20 h-20 bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <span className="text-3xl font-bold text-white">{item.step}</span>
                      </div>
                      <h4 className="font-bold text-gray-900 mb-3 text-lg">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Extended Warranty */}
        <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 rounded-3xl p-12 mb-16 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>
          <div className="relative">
            <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
              Extended Premium Protection
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="flex items-center mb-6">
                  <Star className="h-10 w-10 text-yellow-400 mr-4" />
                  <h3 className="text-2xl font-bold">Extended 3-Year Elite Plan</h3>
                </div>
                <p className="text-indigo-100 mb-6 text-lg">
                  Extend your warranty to 3 years with premium protection including accidental damage coverage and priority support.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">One-time accidental damage protection</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">VIP customer support access</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">Annual premium maintenance kit</span>
                  </li>
                </ul>
                <p className="text-4xl font-bold text-yellow-400">₹299</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border-2 border-yellow-400">
                <div className="flex items-center mb-6">
                  <Crown className="h-10 w-10 text-yellow-400 mr-4" />
                  <h3 className="text-2xl font-bold">Premium 5-Year Platinum Plan</h3>
                </div>
                <p className="text-indigo-100 mb-6 text-lg">
                  Our most comprehensive coverage with 5 years of protection, unlimited accidental damage, and lifetime support.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">Unlimited accidental damage coverage</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">Performance guarantee extension</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
                    <span className="text-indigo-100">Concierge customer support</span>
                  </li>
                </ul>
                <p className="text-4xl font-bold text-yellow-400">₹599</p>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Contact Information */}
        <div className="bg-white rounded-3xl shadow-2xl p-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Premium Warranty Support</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl p-6 mb-6 group-hover:shadow-lg transition-all duration-300">
                <FileText className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2 text-xl">Warranty Claims</h3>
                <p className="text-gray-600 text-lg">warranty@insulatedshop.com</p>
                <p className="text-gray-500">Premium response within 2 hours</p>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-6 mb-6 group-hover:shadow-lg transition-all duration-300">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2 text-xl">Technical Support</h3>
                <p className="text-gray-600 text-lg">+91 12345 67890</p>
                <p className="text-gray-500">Mon-Sat, 9 AM - 7 PM</p>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-6 mb-6 group-hover:shadow-lg transition-all duration-300">
                <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2 text-xl">Service Centers</h3>
                <p className="text-gray-600 text-lg">Available in 25+ cities</p>
                <p className="text-gray-500">Premium service locations</p>
              </div>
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

export default Warranty

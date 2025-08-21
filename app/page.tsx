"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, QrCode, Award, ArrowRight, Shield, BarChart3, Zap, CheckCircle, Star, TrendingUp, MousePointer } from "lucide-react"

export default function LandingPage() {
  const router = useRouter()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [showNavButtons, setShowNavButtons] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      // Show nav buttons when scrolled past hero section (approximately 600px)
      setShowNavButtons(window.scrollY > 600)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleGetStarted = () => {
    router.push("/portal")
  }

  const handleAdminPortal = () => {
    router.push("/admin-portal")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-300 cursor-pointer">
                Eventflow
              </span>
            </div>
            <div className="flex items-center space-x-4">
              {showNavButtons && (
                <>
                  <button 
                    onClick={handleAdminPortal} 
                    className="text-gray-600 hover:text-blue-600 transition-all duration-300 font-medium transform hover:scale-105 opacity-0 animate-fadeIn"
                    style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    Admin Portal
                  </button>
                  <Button 
                    onClick={handleGetStarted} 
                    className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg opacity-0 animate-fadeIn"
                    style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        {/* Interactive background elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute w-96 h-96 bg-blue-100 rounded-full opacity-20 transition-all duration-1000 ease-out"
            style={{
              left: mousePosition.x * 0.02 + 'px',
              top: mousePosition.y * 0.02 + 'px',
            }}
          ></div>
          <div 
            className="absolute w-64 h-64 bg-purple-100 rounded-full opacity-30 transition-all duration-700 ease-out"
            style={{
              right: (window.innerWidth - mousePosition.x) * 0.03 + 'px',
              bottom: (window.innerHeight - mousePosition.y) * 0.03 + 'px',
            }}
          ></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight hover:text-blue-900 transition-colors duration-500">
              Streamline Your
              <span className="text-blue-600 block hover:text-blue-700 transition-colors duration-300">
                Event Management
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-4xl mx-auto leading-relaxed hover:text-gray-700 transition-colors duration-300">
              From registration to certificates, manage every aspect of your events with our 
              <span className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-300"> comprehensive platform</span>.
              Perfect for organizations, clubs, and institutions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                onClick={handleGetStarted} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)'
                }}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={handleAdminPortal}
                className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 px-8 py-4 text-lg rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Admin Portal
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Badge className="bg-blue-50 text-blue-600 mb-4 hover:bg-blue-100 transition-colors duration-300">
              ⚡ Powerful Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 hover:text-gray-800 transition-colors duration-300">
              Everything You Need for
              <span className="text-blue-600 block hover:text-blue-700 transition-colors duration-300">
                Perfect Events
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto hover:text-gray-700 transition-colors duration-300">
              Powerful features designed to make event management effortless and enjoyable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-all duration-300 group-hover:rotate-6">
                  <Users className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Smart Registration</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Intelligent registration forms with custom fields and automated workflows</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-700 transition-all duration-300 group-hover:rotate-6">
                  <QrCode className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-green-600 transition-colors duration-300">QR Check-in</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Contactless attendance tracking with instant QR code scanning</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-all duration-300 group-hover:rotate-6">
                  <Award className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Auto Certificates</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Automatically generate and distribute certificates to attendees</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-700 transition-all duration-300 group-hover:rotate-6">
                  <BarChart3 className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Event Analytics</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Detailed insights and comprehensive reports on event performance</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-teal-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-teal-700 transition-all duration-300 group-hover:rotate-6">
                  <Zap className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-teal-600 transition-colors duration-300">Lightning Fast</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Intuitive interface designed for users of all technical levels</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border-0 shadow-lg group cursor-pointer">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-all duration-300 group-hover:rotate-6">
                  <Calendar className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Real-time Tracking</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">Live attendance monitoring and instant event updates</p>
              </CardContent>
            </Card>
          </div>

          {/* Additional Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-blue-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group cursor-pointer">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-red-600 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-red-700 transition-all duration-300 group-hover:rotate-12">
                    <Shield className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors duration-300">Enterprise Security</h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Bank-grade security with reliable data protection</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">SSL Encryption</Badge>
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">Data Backup</Badge>
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">GDPR Compliant</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group cursor-pointer">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-all duration-300 group-hover:rotate-12">
                    <TrendingUp className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Multi-role Support</h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Comprehensive access control for all user types</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">Organizers</Badge>
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">Participants</Badge>
                  <Badge variant="secondary" className="hover:bg-gray-300 transition-colors duration-300">Admins</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4 group cursor-pointer">
                <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-all duration-300 group-hover:rotate-12">
                  <Calendar className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors duration-300">
                  Eventflow
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md hover:text-gray-300 transition-colors duration-300">
                The ultimate event management platform for organizations, clubs, and institutions. 
                Streamline your events from start to finish.
              </p>
              <div className="flex space-x-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                >
                  Privacy Policy
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-300 transform hover:scale-105"
                >
                  Terms of Service
                </Button>
              </div>
            </div>
            
            <div className="group">
              <h4 className="font-semibold mb-4 group-hover:text-blue-400 transition-colors duration-300">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Event Registration</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">QR Code Check-in</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Certificate Generation</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Analytics & Reports</li>
              </ul>
            </div>
            
            <div className="group">
              <h4 className="font-semibold mb-4 group-hover:text-blue-400 transition-colors duration-300">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Help Center</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Documentation</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Contact Support</li>
                <li className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer">Community</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 mb-4 md:mb-0 hover:text-gray-300 transition-colors duration-300">
                <p>&copy; 2025 Eventflow. All rights reserved.</p>
              </div>
              <div className="flex items-center space-x-4 text-gray-400">
                <span className="hover:text-gray-300 transition-colors duration-300 cursor-pointer">&copy; 2025 Eventflow. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Users, 
  Building2, 
  Award, 
  Target, 
  Heart, 
  Zap, 
  Shield,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

const features = [
  {
    icon: Calendar,
    title: "Event Management",
    description: "Comprehensive tools for creating, managing, and tracking events of any size."
  },
  {
    icon: Users,
    title: "Participant Experience",
    description: "Seamless registration, check-in, and engagement features for attendees."
  },
  {
    icon: Award,
    title: "Digital Certificates",
    description: "Automated certificate generation and distribution for completed events."
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime guarantee."
  },
  {
    icon: Zap,
    title: "Real-time Analytics",
    description: "Live insights and detailed reports to measure event success."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Support for events worldwide with multi-language capabilities."
  }
]

const team = [
  {
    name: "Sarah Johnson",
    role: "Chief Executive Officer",
    bio: "Former VP of Events at TechCorp, 15+ years in event technology.",
    image: "/placeholder-user.jpg"
  },
  {
    name: "Michael Chen",
    role: "Chief Technology Officer",
    bio: "Ex-Google engineer, passionate about scalable event solutions.",
    image: "/placeholder-user.jpg"
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Product",
    bio: "Product strategy expert with focus on user experience design.",
    image: "/placeholder-user.jpg"
  },
  {
    name: "David Kim",
    role: "Head of Engineering",
    bio: "Full-stack developer with expertise in real-time systems.",
    image: "/placeholder-user.jpg"
  }
]

const stats = [
  { label: "Events Organized", value: "10,000+", icon: Calendar },
  { label: "Active Users", value: "50,000+", icon: Users },
  { label: "Organizations", value: "1,200+", icon: Building2 },
  { label: "Certificates Issued", value: "75,000+", icon: Award }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="participant" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About Eventflow
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We're revolutionizing how organizations create, manage, and scale their events. 
            From small workshops to large conferences, Eventflow makes event management effortless.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Contact Sales</Button>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <Card className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              To democratize event management by providing powerful, intuitive tools that enable 
              organizations of all sizes to create meaningful connections and memorable experiences. 
              We believe every event should be accessible, engaging, and impactful.
            </p>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              To become the world's leading event management platform, fostering a global 
              community where knowledge sharing, networking, and collaboration happen seamlessly. 
              We envision a future where every event creates lasting value and connections.
            </p>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Trusted by Organizations Worldwide
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <stat.icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Overview */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Eventflow?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive features designed to simplify every aspect of event management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to revolutionizing event management
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <Badge variant="secondary" className="mb-3">{member.role}</Badge>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Values */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  <Users className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">People First</h3>
              <p className="opacity-90">
                We prioritize user experience and community building in every decision we make.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  <Zap className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="opacity-90">
                We continuously evolve our platform with cutting-edge technology and features.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  <Shield className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Trust</h3>
              <p className="opacity-90">
                We maintain the highest standards of security, privacy, and reliability.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="p-8">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl">Get in Touch</CardTitle>
              <CardDescription>
                Ready to transform your event management? We'd love to hear from you.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600">hello@eventflow.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Phone className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-600">+1 (555) 123-EVENT</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <MapPin className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">Headquarters</p>
                  <p className="text-gray-600">123 Innovation Drive<br />San Francisco, CA 94107</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-8">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl">Follow Us</CardTitle>
              <CardDescription>
                Stay updated with the latest news and product updates.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center gap-2" asChild>
                  <Link href="#" target="_blank">
                    <Twitter className="h-4 w-4" />
                    Twitter
                  </Link>
                </Button>
                <Button variant="outline" className="flex items-center gap-2" asChild>
                  <Link href="#" target="_blank">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </Link>
                </Button>
                <Button variant="outline" className="flex items-center gap-2" asChild>
                  <Link href="#" target="_blank">
                    <Github className="h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
                <Button variant="outline" className="flex items-center gap-2" asChild>
                  <Link href="#" target="_blank">
                    <Globe className="h-4 w-4" />
                    Blog
                  </Link>
                </Button>
              </div>
              
              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">Join Our Newsletter</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Get the latest updates, tips, and insights delivered to your inbox.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                  />
                  <Button size="sm">Subscribe</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 p-12 bg-white rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of organizations already using Eventflow to create amazing events.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg">
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

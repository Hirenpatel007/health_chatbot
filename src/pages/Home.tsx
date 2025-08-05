import { motion } from 'framer-motion'
import {
    BarChart3,
    Clock,
    Heart,
    MessageCircle,
    Shield,
    Stethoscope,
    Users
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useThemeStore } from '../store/themeStore'

const Home = () => {
  const { isDark } = useThemeStore()

  const features = [
    {
      icon: MessageCircle,
      title: 'AI-Powered Chat',
      description: 'Get instant support and guidance from our empathetic AI assistant',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      link: '/chat'
    },
    {
      icon: Stethoscope,
      title: 'Symptom Checker',
      description: 'Assess your mental health symptoms with our comprehensive tool',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      link: '/symptoms'
    },
    {
      icon: BarChart3,
      title: 'Mood Tracking',
      description: 'Monitor your emotional well-being with daily mood tracking',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      link: '/mood'
    }
  ]

  const benefits = [
    {
      icon: Shield,
      title: 'Private & Secure',
      description: 'Your conversations and data are completely confidential'
    },
    {
      icon: Clock,
      title: '24/7 Available',
      description: 'Access support anytime, anywhere you need it'
    },
    {
      icon: Users,
      title: 'Professional Guidance',
      description: 'AI trained on evidence-based therapeutic approaches'
    }
  ]

  return (
    <div className={`min-h-screen ${isDark ? 'text-white' : 'text-gray-900'}`}>
      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Heart className="h-16 w-16 text-purple-600 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Your Mental Health Companion
            </h1>
            <p className={`text-xl md:text-2xl mb-8 max-w-3xl mx-auto ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Get personalized support, track your mood, and take control of your mental wellness journey
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                to="/chat"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Start Chatting
              </Link>
              <Link
                to="/symptoms"
                className={`px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-600 hover:text-white transition-all duration-200 ${
                  isDark ? 'hover:bg-purple-600' : ''
                }`}
              >
                Check Symptoms
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for Mental Wellness
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Comprehensive tools and support to help you on your mental health journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className={`p-8 rounded-2xl glass-effect hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                  isDark ? 'bg-gray-800/50' : 'bg-white/80'
                }`}
              >
                <div className={`${feature.bgColor} ${feature.color} p-4 rounded-xl w-fit mb-6`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {feature.description}
                </p>
                <Link
                  to={feature.link}
                  className={`inline-flex items-center ${feature.color} font-medium hover:underline`}
                >
                  Get Started →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={`px-4 py-20 sm:px-6 lg:px-8 ${
        isDark ? 'bg-gray-800/30' : 'bg-gray-50/50'
      }`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose MindCare?
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Built with your privacy, accessibility, and well-being in mind
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index + 0.5 }}
                className="text-center"
              >
                <div className={`${isDark ? 'bg-gray-700' : 'bg-white'} p-6 rounded-full w-fit mx-auto mb-6 shadow-lg`}>
                  <benefit.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={`p-12 rounded-3xl glass-effect ${
              isDark ? 'bg-gradient-to-br from-purple-900/30 to-blue-900/30' : 'bg-gradient-to-br from-purple-50 to-blue-50'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Take the first step towards better mental health today
            </p>
            <Link
              to="/chat"
              className="inline-block px-12 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Begin Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home

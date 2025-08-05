import { motion } from 'framer-motion'
import {
    BarChart3,
    Heart,
    LogOut,
    Menu,
    MessageCircle,
    Moon,
    Stethoscope,
    Sun,
    X
} from 'lucide-react'
import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useChatStore, useMoodStore } from '../store/appStore'
import { useThemeStore } from '../store/themeStore'

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useThemeStore()
  const { clearChat } = useChatStore()
  const { clearMoodData } = useMoodStore()
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const handleLogout = () => {
    // Clear all user data on logout
    clearChat()
    clearMoodData()
    localStorage.removeItem('chat-storage')
    localStorage.removeItem('mood-storage')
    navigate('/')
  }

  const navItems = [
    { path: '/home', label: 'Home', icon: Heart },
    { path: '/chat', label: 'Chat', icon: MessageCircle },
    { path: '/symptoms', label: 'Symptoms', icon: Stethoscope },
    { path: '/mood', label: 'Mood Tracker', icon: BarChart3 },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 glass-effect ${
      isDark ? 'bg-gray-800/90' : 'bg-white/90'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/home" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-purple-600" />
            <span className={`text-xl font-bold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              MindCare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative"
                >
                  <motion.div
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'text-purple-600 bg-purple-50'
                        : isDark
                        ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </motion.div>
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600"
                      layoutId="navbar-indicator"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Theme Toggle & Logout & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <motion.button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </motion.button>

            {/* Logout Button */}
            <motion.button
              onClick={handleLogout}
              className={`hidden md:flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-medium">Logout</span>
            </motion.button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`md:hidden py-4 ${
              isDark ? 'border-gray-700' : 'border-gray-200'
            } border-t`}
          >
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 transition-colors ${
                    isActive
                      ? 'text-purple-600 bg-purple-50'
                      : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
            
            {/* Mobile Logout */}
            <button
              onClick={() => {
                handleLogout()
                setIsMenuOpen(false)
              }}
              className={`flex items-center space-x-3 px-4 py-3 w-full transition-colors ${
                isDark
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Logout</span>
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

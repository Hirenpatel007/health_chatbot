import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'
import { useThemeStore } from '../store/themeStore'

const TypingIndicator = () => {
  const { isDark } = useThemeStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex justify-start mb-4"
    >
      <div className="flex items-end space-x-2">
        {/* Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
          <Bot className="h-5 w-5 text-white" />
        </div>

        {/* Typing bubble */}
        <div className={`relative px-4 py-3 rounded-2xl ${
          isDark ? 'bg-gray-700' : 'bg-white shadow-md'
        }`}>
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <motion.div
                className={`w-2 h-2 rounded-full ${
                  isDark ? 'bg-gray-400' : 'bg-gray-500'
                }`}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: 0
                }}
              />
              <motion.div
                className={`w-2 h-2 rounded-full ${
                  isDark ? 'bg-gray-400' : 'bg-gray-500'
                }`}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: 0.2
                }}
              />
              <motion.div
                className={`w-2 h-2 rounded-full ${
                  isDark ? 'bg-gray-400' : 'bg-gray-500'
                }`}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: 0.4
                }}
              />
            </div>
          </div>

          {/* Message tail */}
          <div className={`absolute left-0 top-4 w-3 h-3 transform -translate-x-1 rotate-45 ${
            isDark ? 'bg-gray-700' : 'bg-white'
          }`}></div>
        </div>
      </div>
    </motion.div>
  )
}

export default TypingIndicator

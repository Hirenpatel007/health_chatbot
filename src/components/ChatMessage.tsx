import { motion } from 'framer-motion'
import { Bot, User } from 'lucide-react'
import React from 'react'
import { Message } from '../store/appStore'
import { useThemeStore } from '../store/themeStore'

interface ChatMessageProps {
  message: Message
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { isDark } = useThemeStore()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div className={`flex max-w-xs lg:max-w-md xl:max-w-lg ${
        message.isBot ? 'flex-row' : 'flex-row-reverse'
      } items-end space-x-2`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          message.isBot
            ? 'bg-gradient-to-r from-purple-600 to-blue-600'
            : isDark
            ? 'bg-gray-600'
            : 'bg-gray-400'
        }`}>
          {message.isBot ? (
            <Bot className="h-5 w-5 text-white" />
          ) : (
            <User className="h-5 w-5 text-white" />
          )}
        </div>

        {/* Message bubble */}
        <div className={`relative px-4 py-3 rounded-2xl ${
          message.isBot
            ? isDark
              ? 'bg-gray-700 text-white'
              : 'bg-white text-gray-900 shadow-md'
            : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.text}
          </p>
          
          {/* Timestamp */}
          <div className={`text-xs mt-2 ${
            message.isBot
              ? isDark
                ? 'text-gray-400'
                : 'text-gray-500'
              : 'text-purple-100'
          }`}>
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>

          {/* Message tail */}
          <div className={`absolute ${
            message.isBot ? 'left-0 top-4' : 'right-0 top-4'
          } w-3 h-3 transform ${
            message.isBot ? '-translate-x-1 rotate-45' : 'translate-x-1 rotate-45'
          } ${
            message.isBot
              ? isDark
                ? 'bg-gray-700'
                : 'bg-white'
              : 'bg-gradient-to-r from-purple-600 to-blue-600'
          }`}></div>
        </div>
      </div>
    </motion.div>
  )
}

export default ChatMessage

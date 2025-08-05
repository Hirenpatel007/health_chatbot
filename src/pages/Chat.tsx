import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Send } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import ChatMessage from '../components/ChatMessage'
import TypingIndicator from '../components/TypingIndicator'
import { useChatStore } from '../store/appStore'
import { useThemeStore } from '../store/themeStore'

const Chat = () => {
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { messages, isTyping, addMessage, setTyping } = useChatStore()
  const { isDark } = useThemeStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  // Predefined responses for demo purposes
  const responses = {
    greeting: [
      "Hello! I'm here to support you. How are you feeling today?",
      "Hi there! I'm glad you reached out. What's on your mind?",
      "Welcome! I'm here to listen and help. How can I support you today?"
    ],
    mood: [
      "I understand that you're going through a tough time. Your feelings are valid, and it's okay to not be okay sometimes.",
      "Thank you for sharing how you feel. What do you think might be contributing to these feelings?",
      "It sounds like you're dealing with a lot right now. Would you like to talk about what's been weighing on your mind?"
    ],
    anxiety: [
      "Anxiety can be overwhelming. Let's try a quick breathing exercise: breathe in for 4 counts, hold for 4, and breathe out for 6. How does that feel?",
      "I hear that you're feeling anxious. What specific thoughts or situations are triggering these feelings?",
      "Anxiety is your mind's way of trying to protect you. What coping strategies have you tried before?"
    ],
    support: [
      "Remember, seeking help is a sign of strength, not weakness. You're taking an important step by talking about this.",
      "You're not alone in this. Many people experience similar challenges, and there are ways to work through them.",
      "It's important to be kind to yourself during difficult times. What's one small thing you could do today to take care of yourself?"
    ]
  }

  const getRandomResponse = (category: keyof typeof responses) => {
    const categoryResponses = responses[category]
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)]
  }

  const generateResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return getRandomResponse('greeting')
    } else if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
      return getRandomResponse('mood')
    } else if (lowerMessage.includes('anxious') || lowerMessage.includes('worried') || lowerMessage.includes('nervous')) {
      return getRandomResponse('anxiety')
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return getRandomResponse('support')
    } else {
      return getRandomResponse('support')
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    // Add user message
    addMessage({
      text: inputValue,
      isBot: false,
    })

    const userMessage = inputValue
    setInputValue('')
    setTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateResponse(userMessage)
      addMessage({
        text: botResponse,
        isBot: true,
      })
      setTyping(false)
    }, 1500 + Math.random() * 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const quickReplies = [
    "I'm feeling anxious",
    "I need someone to talk to",
    "How can I cope with stress?",
    "I'm having trouble sleeping"
  ]

  return (
    <div className={`min-h-screen flex flex-col ${
      isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'
    }`}>
      {/* Header */}
      <div className={`p-4 border-b ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white/90 border-gray-200'
      } backdrop-blur-md`}>
        <div className="max-w-4xl mx-auto flex items-center space-x-3">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                MindCare Assistant
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Online • Ready to help
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <Bot className="h-16 w-16 text-purple-600 mx-auto mb-4" />
              <h2 className={`text-2xl font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Welcome to MindCare Chat
              </h2>
              <p className={`text-lg mb-6 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                I'm here to listen and support you. How are you feeling today?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => setInputValue(reply)}
                    className={`p-3 rounded-lg border text-sm transition-all hover:scale-105 ${
                      isDark
                        ? 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
          </AnimatePresence>

          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className={`p-4 border-t ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white/90 border-gray-200'
      } backdrop-blur-md`}>
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-3">
            <div className="flex-1 relative">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message here..."
                rows={1}
                className={`w-full p-4 pr-12 rounded-xl border resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                style={{ minHeight: '56px', maxHeight: '120px' }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-all ${
                  inputValue.trim()
                    ? 'bg-purple-600 text-white hover:bg-purple-700 hover:scale-105'
                    : isDark
                    ? 'bg-gray-600 text-gray-400'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat

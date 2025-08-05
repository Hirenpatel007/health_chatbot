import { motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Chat from './pages/Chat'
import Home from './pages/Home'
import Login from './pages/Login'
import MoodTracker from './pages/MoodTracker'
import SymptomChecker from './pages/SymptomChecker'
import { useThemeStore } from './store/themeStore'

function App() {
  const { isDark } = useThemeStore()
  const location = useLocation()
  const isLoginPage = location.pathname === '/' || location.pathname === '/login'

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'dark bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-purple-50'
    }`}>
      {!isLoginPage && <Navbar />}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={!isLoginPage ? "pt-16" : ""}
      >
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/symptoms" element={<SymptomChecker />} />
          <Route path="/mood" element={<MoodTracker />} />
        </Routes>
      </motion.main>
    </div>
  )
}

export default App

import { motion } from 'framer-motion'
import {
    AlertCircle,
    CheckCircle,
    ChevronRight,
    Stethoscope
} from 'lucide-react'
import { useState } from 'react'
import { useThemeStore } from '../store/themeStore'

const SymptomChecker = () => {
  const { isDark } = useThemeStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [results, setResults] = useState<any>(null)

  const questions = [
    {
      id: 'mood',
      question: 'How would you describe your mood over the past two weeks?',
      options: [
        { value: 'very_low', label: 'Very low, sad, or hopeless', score: 3 },
        { value: 'low', label: 'Often low or down', score: 2 },
        { value: 'mixed', label: 'Mixed - some good and bad days', score: 1 },
        { value: 'good', label: 'Generally good or stable', score: 0 }
      ]
    },
    {
      id: 'energy',
      question: 'How are your energy levels?',
      options: [
        { value: 'very_low', label: 'Very low, constantly tired', score: 3 },
        { value: 'low', label: 'Lower than usual', score: 2 },
        { value: 'normal', label: 'About normal', score: 1 },
        { value: 'high', label: 'Higher than usual', score: 0 }
      ]
    },
    {
      id: 'sleep',
      question: 'How has your sleep been?',
      options: [
        { value: 'very_poor', label: 'Very poor - barely sleeping', score: 3 },
        { value: 'poor', label: 'Poor - trouble falling or staying asleep', score: 2 },
        { value: 'fair', label: 'Fair - some sleep issues', score: 1 },
        { value: 'good', label: 'Good - sleeping well', score: 0 }
      ]
    },
    {
      id: 'anxiety',
      question: 'Do you experience anxiety or worry?',
      options: [
        { value: 'severe', label: 'Severe - overwhelming anxiety', score: 3 },
        { value: 'moderate', label: 'Moderate - frequent worry', score: 2 },
        { value: 'mild', label: 'Mild - occasional anxiety', score: 1 },
        { value: 'none', label: 'Rarely or never', score: 0 }
      ]
    },
    {
      id: 'concentration',
      question: 'How is your ability to concentrate?',
      options: [
        { value: 'very_poor', label: 'Very poor - can\'t focus at all', score: 3 },
        { value: 'poor', label: 'Poor - significant difficulty', score: 2 },
        { value: 'fair', label: 'Fair - some difficulty', score: 1 },
        { value: 'good', label: 'Good - no issues', score: 0 }
      ]
    }
  ]

  const handleAnswer = (questionId: string, answer: string, score: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer,
      [`${questionId}_score`]: score.toString()
    }))
  }

  const calculateResults = () => {
    const totalScore = Object.keys(answers)
      .filter(key => key.endsWith('_score'))
      .reduce((sum, key) => sum + parseInt(answers[key]), 0)

    let severity = 'low'
    let message = ''
    let recommendations = []

    if (totalScore <= 3) {
      severity = 'low'
      message = 'Your responses suggest minimal mental health concerns at this time.'
      recommendations = [
        'Continue practicing good self-care',
        'Maintain regular sleep and exercise habits',
        'Stay connected with friends and family'
      ]
    } else if (totalScore <= 7) {
      severity = 'mild'
      message = 'Your responses suggest some mental health symptoms that may benefit from attention.'
      recommendations = [
        'Consider speaking with a mental health professional',
        'Practice stress management techniques',
        'Ensure you\'re getting adequate sleep and exercise'
      ]
    } else if (totalScore <= 11) {
      severity = 'moderate'
      message = 'Your responses suggest moderate mental health symptoms that would benefit from professional support.'
      recommendations = [
        'Strongly consider reaching out to a mental health professional',
        'Contact your primary care doctor',
        'Lean on your support system'
      ]
    } else {
      severity = 'high'
      message = 'Your responses suggest significant mental health symptoms that require professional attention.'
      recommendations = [
        'Please reach out to a mental health professional as soon as possible',
        'Contact your doctor or a crisis helpline if needed',
        'Don\'t hesitate to seek immediate help if you\'re in crisis'
      ]
    }

    setResults({
      score: totalScore,
      severity,
      message,
      recommendations
    })
  }

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      calculateResults()
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const restart = () => {
    setCurrentStep(0)
    setAnswers({})
    setResults(null)
  }

  if (results) {
    return (
      <div className={`min-h-screen py-20 px-4 ${
        isDark ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-purple-50'
      }`}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-8 rounded-3xl glass-effect ${
              isDark ? 'bg-gray-800/50' : 'bg-white/80'
            }`}
          >
            <div className="text-center mb-8">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                results.severity === 'low' ? 'bg-green-100' :
                results.severity === 'mild' ? 'bg-yellow-100' :
                results.severity === 'moderate' ? 'bg-orange-100' : 'bg-red-100'
              }`}>
                {results.severity === 'low' ? 
                  <CheckCircle className="h-8 w-8 text-green-600" /> :
                  <AlertCircle className={`h-8 w-8 ${
                    results.severity === 'mild' ? 'text-yellow-600' :
                    results.severity === 'moderate' ? 'text-orange-600' : 'text-red-600'
                  }`} />
                }
              </div>
              <h2 className="text-3xl font-bold mb-4">Assessment Complete</h2>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {results.message}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Recommendations</h3>
                <ul className="space-y-3">
                  {results.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex items-start space-x-3">
                      <ChevronRight className={`h-5 w-5 mt-0.5 ${
                        results.severity === 'low' ? 'text-green-600' :
                        results.severity === 'mild' ? 'text-yellow-600' :
                        results.severity === 'moderate' ? 'text-orange-600' : 'text-red-600'
                      }`} />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Remember</h3>
                <div className={`p-4 rounded-lg ${
                  isDark ? 'bg-blue-900/30' : 'bg-blue-50'
                } border border-blue-200`}>
                  <p className={`text-sm ${isDark ? 'text-blue-200' : 'text-blue-800'}`}>
                    This assessment is not a substitute for professional medical advice. 
                    If you're experiencing a mental health crisis, please contact a 
                    crisis helpline or seek immediate professional help.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-4">
              <button
                onClick={restart}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Take Assessment Again
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentStep]
  const progress = ((currentStep + 1) / questions.length) * 100

  return (
    <div className={`min-h-screen py-20 px-4 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-purple-50'
    }`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Stethoscope className="h-16 w-16 text-purple-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Mental Health Symptom Checker</h1>
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Answer a few questions to get insights about your mental health
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className={`w-full h-2 rounded-full ${
            isDark ? 'bg-gray-700' : 'bg-gray-200'
          }`}>
            <motion.div
              className="h-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className={`p-8 rounded-3xl glass-effect ${
            isDark ? 'bg-gray-800/50' : 'bg-white/80'
          }`}
        >
          <h2 className="text-2xl font-semibold mb-8">{currentQuestion.question}</h2>
          
          <div className="space-y-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(currentQuestion.id, option.value, option.score)}
                className={`w-full p-4 text-left rounded-xl border-2 transition-all hover:scale-105 ${
                  answers[currentQuestion.id] === option.value
                    ? 'border-purple-600 bg-purple-50 text-purple-900'
                    : isDark
                    ? 'border-gray-600 bg-gray-700 hover:border-gray-500'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.label}</span>
                  {answers[currentQuestion.id] === option.value && (
                    <CheckCircle className="h-5 w-5 text-purple-600" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`px-6 py-3 rounded-lg transition-colors ${
                currentStep === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : isDark
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Previous
            </button>
            
            <button
              onClick={nextStep}
              disabled={!answers[currentQuestion.id]}
              className={`px-6 py-3 rounded-lg transition-colors ${
                !answers[currentQuestion.id]
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {currentStep === questions.length - 1 ? 'Get Results' : 'Next'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SymptomChecker

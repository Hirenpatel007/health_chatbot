import { motion } from 'framer-motion'
import {
    Activity,
    BarChart3,
    Plus,
    TrendingUp
} from 'lucide-react'
import { useState } from 'react'
import { useMoodStore } from '../store/appStore'
import { useThemeStore } from '../store/themeStore'

const MoodTracker = () => {
  const { isDark } = useThemeStore()
  const { moodEntries, addMoodEntry, getMoodTrend } = useMoodStore()
  const [selectedMood, setSelectedMood] = useState<number>(3)
  const [notes, setNotes] = useState('')
  const [activities, setActivities] = useState<string[]>([])
  const [showAddForm, setShowAddForm] = useState(false)

  const moodOptions = [
    { value: 1, label: 'Very Bad', icon: '😞', color: 'text-red-600' },
    { value: 2, label: 'Bad', icon: '😕', color: 'text-orange-600' },
    { value: 3, label: 'Okay', icon: '😐', color: 'text-yellow-600' },
    { value: 4, label: 'Good', icon: '😊', color: 'text-green-600' },
    { value: 5, label: 'Great', icon: '😄', color: 'text-emerald-600' }
  ]

  const activityOptions = [
    'Exercise', 'Meditation', 'Reading', 'Music', 'Friends', 'Work', 
    'Nature', 'Sleep', 'Cooking', 'Learning', 'Gaming', 'Art'
  ]

  const handleSubmitMood = () => {
    addMoodEntry({
      mood: selectedMood,
      date: new Date(),
      notes: notes.trim() || undefined,
      activities: activities.length > 0 ? activities : undefined
    })
    
    setSelectedMood(3)
    setNotes('')
    setActivities([])
    setShowAddForm(false)
  }

  const toggleActivity = (activity: string) => {
    setActivities(prev => 
      prev.includes(activity)
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    )
  }

  const getMoodAverage = () => {
    if (moodEntries.length === 0) return 0
    const sum = moodEntries.reduce((acc, entry) => acc + entry.mood, 0)
    return (sum / moodEntries.length).toFixed(1)
  }

  const getRecentEntries = () => {
    return moodEntries
      .slice(-7)
      .reverse()
  }

  const getMoodColor = (mood: number) => {
    const colors = {
      1: 'bg-red-500',
      2: 'bg-orange-500',
      3: 'bg-yellow-500',
      4: 'bg-green-500',
      5: 'bg-emerald-500'
    }
    return colors[mood as keyof typeof colors] || 'bg-gray-500'
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric'
    }).format(new Date(date))
  }

  return (
    <div className={`min-h-screen py-20 px-4 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-purple-50'
    }`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <BarChart3 className="h-16 w-16 text-purple-600 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Mood Tracker</h1>
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Track your daily mood and see patterns over time
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Add Mood Section */}
          <div className={`lg:col-span-2 p-6 rounded-3xl glass-effect ${
            isDark ? 'bg-gray-800/50' : 'bg-white/80'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Today's Mood</h2>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Entry</span>
              </button>
            </div>

            {showAddForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-6"
              >
                {/* Mood Selection */}
                <div>
                  <label className="block text-lg font-medium mb-4">How are you feeling?</label>
                  <div className="grid grid-cols-5 gap-3">
                    {moodOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setSelectedMood(option.value)}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          selectedMood === option.value
                            ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/30'
                            : isDark
                            ? 'border-gray-600 hover:border-gray-500'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-3xl mb-2">{option.icon}</div>
                        <div className={`text-sm font-medium ${option.color}`}>
                          {option.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <label className="block text-lg font-medium mb-4">What did you do today?</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {activityOptions.map((activity) => (
                      <button
                        key={activity}
                        onClick={() => toggleActivity(activity)}
                        className={`p-2 rounded-lg border text-sm transition-all ${
                          activities.includes(activity)
                            ? 'border-purple-600 bg-purple-50 text-purple-900 dark:bg-purple-900/30 dark:text-purple-200'
                            : isDark
                            ? 'border-gray-600 text-gray-300 hover:border-gray-500'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {activity}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-lg font-medium mb-4">Notes (optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How was your day? Any thoughts or reflections..."
                    rows={3}
                    className={`w-full p-3 rounded-lg border resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmitMood}
                  className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  Save Mood Entry
                </button>
              </motion.div>
            )}

            {/* Recent Entries */}
            {!showAddForm && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Recent Entries</h3>
                {moodEntries.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className={`h-12 w-12 mx-auto mb-4 ${
                      isDark ? 'text-gray-600' : 'text-gray-400'
                    }`} />
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                      No mood entries yet. Start tracking your mood today!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getRecentEntries().map((entry) => (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-lg border ${
                          isDark ? 'border-gray-600 bg-gray-700/50' : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getMoodColor(entry.mood)}`}>
                              <span className="text-white font-bold">{entry.mood}</span>
                            </div>
                            <span className="font-medium">
                              {moodOptions.find(m => m.value === entry.mood)?.label}
                            </span>
                          </div>
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {formatDate(entry.date)}
                          </span>
                        </div>
                        {entry.activities && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {entry.activities.map((activity) => (
                              <span
                                key={activity}
                                className={`px-2 py-1 text-xs rounded ${
                                  isDark ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-700'
                                }`}
                              >
                                {activity}
                              </span>
                            ))}
                          </div>
                        )}
                        {entry.notes && (
                          <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                            {entry.notes}
                          </p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* Average Mood */}
            <div className={`p-6 rounded-2xl glass-effect ${
              isDark ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600" />
                <h3 className="text-lg font-semibold">Average Mood</h3>
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {getMoodAverage()}
              </div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Based on {moodEntries.length} entries
              </p>
            </div>

            {/* Mood Chart */}
            <div className={`p-6 rounded-2xl glass-effect ${
              isDark ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className="flex items-center space-x-3 mb-4">
                <BarChart3 className="h-6 w-6 text-purple-600" />
                <h3 className="text-lg font-semibold">7-Day Trend</h3>
              </div>
              {moodEntries.length > 0 ? (
                <div className="space-y-2">
                  {getRecentEntries().slice(0, 7).map((entry, index) => (
                    <div key={entry.id} className="flex items-center space-x-3">
                      <div className="w-16 text-sm">
                        {formatDate(entry.date)}
                      </div>
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getMoodColor(entry.mood)}`}
                          style={{ width: `${(entry.mood / 5) * 100}%` }}
                        />
                      </div>
                      <div className="w-8 text-sm text-right">
                        {entry.mood}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Start tracking to see your mood trends
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoodTracker

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
  type?: 'text' | 'quick-reply' | 'assessment'
}

export interface MoodEntry {
  id: string
  mood: number // 1-5 scale
  date: Date
  notes?: string
  activities?: string[]
}

interface ChatState {
  messages: Message[]
  isTyping: boolean
  currentAssessment: any | null
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void
  setTyping: (typing: boolean) => void
  clearChat: () => void
  setAssessment: (assessment: any) => void
}

interface MoodState {
  moodEntries: MoodEntry[]
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void
  getMoodTrend: () => number[]
  clearMoodData: () => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      isTyping: false,
      currentAssessment: null,
      addMessage: (message) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              ...message,
              id: Date.now().toString(),
              timestamp: new Date(),
            },
          ],
        })),
      setTyping: (typing) => set({ isTyping: typing }),
      clearChat: () => set({ messages: [], currentAssessment: null }),
      setAssessment: (assessment) => set({ currentAssessment: assessment }),
    }),
    {
      name: 'chat-storage',
    }
  )
)

export const useMoodStore = create<MoodState>()(
  persist(
    (set, get) => ({
      moodEntries: [],
      addMoodEntry: (entry) =>
        set((state) => ({
          moodEntries: [
            ...state.moodEntries,
            {
              ...entry,
              id: Date.now().toString(),
            },
          ],
        })),
      getMoodTrend: () => {
        const entries = get().moodEntries
        const last7Days = entries
          .slice(-7)
          .map((entry) => entry.mood)
        return last7Days
      },
      clearMoodData: () => set({ moodEntries: [] }),
    }),
    {
      name: 'mood-storage',
    }
  )
)

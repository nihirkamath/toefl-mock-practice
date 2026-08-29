import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'toefl-mock-progress-v1'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [attempts, setAttempts] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        setAttempts(JSON.parse(raw))
      }
    } catch (e) {
      console.error('Failed to load progress', e)
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts))
      } catch (e) {
        console.error('Failed to save progress', e)
      }
    }
  }, [attempts, loaded])

  const addAttempt = (attempt) => {
    setAttempts((prev) => [
      { ...attempt, date: new Date().toISOString(), id: Date.now().toString() },
      ...prev,
    ])
  }

  const clearAll = () => {
    setAttempts([])
  }

  const removeAttempt = (id) => {
    setAttempts((prev) => prev.filter((a) => a.id !== id))
  }

  const value = {
    attempts,
    addAttempt,
    clearAll,
    removeAttempt,
    loaded,
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider')
  }
  return ctx
}

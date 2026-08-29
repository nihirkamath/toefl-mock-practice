import { useEffect, useRef, useState } from 'react'

// Countdown hook. `seconds` is the starting count. When `running` is true,
// it decrements each second until it reaches 0, then calls onComplete.
export function useCountdown(seconds, running, onComplete) {
  const [remaining, setRemaining] = useState(seconds)
  const intervalRef = useRef(null)
  const doneRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    setRemaining(seconds)
    doneRef.current = false
  }, [seconds])

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (!running || doneRef.current) {
      return
    }
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
          if (!doneRef.current) {
            doneRef.current = true
            onCompleteRef.current && onCompleteRef.current()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [running])

  return remaining
}

// Format an integer number of seconds as mm:ss
export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

"use client"

import { useEffect, useState } from "react"

interface CountUpTextProps {
  targetNumber: number
  duration?: number // in ms
  className?: string
}

export const CountUpText = ({ targetNumber, duration = 5000, className = "" }: CountUpTextProps) => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    let start = 0
    const step = Math.ceil(targetNumber / (duration / 30))

    const interval = setInterval(() => {
      start += step
      if (start >= targetNumber) {
        setCurrent(targetNumber)
        clearInterval(interval)
      } else {
        setCurrent(start)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [targetNumber, duration])

  return <span className={className}>{current.toLocaleString()}</span>
}

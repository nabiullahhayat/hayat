import { useEffect, useState } from 'react'

function TypewriterText({ words, className = '', speed = 70, pause = 2200 }) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]
    let delay = isDeleting ? speed / 2 : speed
    let action

    if (!isDeleting && displayed === currentWord) {
      delay = pause
      action = () => setIsDeleting(true)
    } else if (isDeleting && displayed === '') {
      delay = 0
      action = () => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }
    } else {
      action = () => {
        setDisplayed(
          isDeleting
            ? currentWord.slice(0, displayed.length - 1)
            : currentWord.slice(0, displayed.length + 1),
        )
      }
    }

    const timeout = setTimeout(action, delay)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, wordIndex, words, speed, pause])

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="gradient-text">{displayed}</span>
      <span
        className="chart-live-dot ml-0.5 inline-block h-[1em] w-0.5 bg-cyan-400"
        aria-hidden="true"
      />
    </span>
  )
}

export default TypewriterText

import { Play, Square } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { features } from '../config/rollout.js'
import { introTranscript } from '../data/trainer.js'
import QubiAvatar from './QubiAvatar.jsx'

const welcomeCaption = 'Hi, I am Qubi. Tap the play button to hear a short welcome.'
const stoppedCaption = 'Press play to hear Qubi again.'

function readStorage(storageName, key) {
  try {
    return window[storageName].getItem(key)
  } catch {
    return null
  }
}

function writeStorage(storageName, key, value) {
  try {
    window[storageName].setItem(key, value)
  } catch {
    // Audio playback should still work when browser storage is unavailable.
  }
}

function removeStorage(storageName, key) {
  try {
    window[storageName].removeItem(key)
  } catch {
    // Audio playback should still work when browser storage is unavailable.
  }
}

function isSaveDataEnabled() {
  try {
    return window.navigator.connection?.saveData === true
  } catch {
    return false
  }
}

function getValidCues(value) {
  if (!Array.isArray(value)) return []
  if (!value.every((cue) => (
    cue && Number.isFinite(cue.start) && Number.isFinite(cue.end)
    && cue.start >= 0 && cue.end > cue.start && typeof cue.text === 'string'
  ))) return []
  return [...value].sort((a, b) => a.start - b.start)
}

function captionForTime(cues, time) {
  let latestCue = null
  for (const cue of cues) {
    if (cue.start > time) break
    latestCue = cue
  }
  return latestCue?.text ?? ''
}

export default function QubiGuide() {
  const cardRef = useRef(null)
  const robotRef = useRef(null)
  const audioRef = useRef(null)
  const audioContextRef = useRef(null)
  const analyserRef = useRef(null)
  const sourceRef = useRef(null)
  const samplesRef = useRef(null)
  const audioGraphReadyRef = useRef(false)
  const audioGraphSetupRef = useRef(null)
  const animationFrameRef = useRef(null)
  const smoothedLevelRef = useRef(0)
  const captionsRef = useRef([])
  const captionsLoadedRef = useRef(false)
  const captionsAbortRef = useRef(null)
  const fakeMouthRef = useRef(false)
  const playbackAttemptRef = useRef(0)
  const startPlaybackRef = useRef(null)
  const stopPlaybackRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [audioUnavailable, setAudioUnavailable] = useState(false)
  const [captionText, setCaptionText] = useState(welcomeCaption)
  const [mouthLevel, setMouthLevel] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  const resetTilt = useCallback(() => {
    cardRef.current?.style.setProperty('--qubi-card-tilt-x', '0deg')
    cardRef.current?.style.setProperty('--qubi-card-tilt-y', '0deg')
    robotRef.current?.style.setProperty('--qubi-robot-tilt-x', '0deg')
    robotRef.current?.style.setProperty('--qubi-robot-tilt-y', '0deg')
  }, [])

  const handlePointerMove = useCallback((event) => {
    if (reducedMotion || event.pointerType === 'touch') {
      resetTilt()
      return
    }

    const card = cardRef.current
    if (!card) return
    const bounds = card.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return

    const horizontal = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2))
    const vertical = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2))
    card.style.setProperty('--qubi-card-tilt-x', `${-vertical * 8}deg`)
    card.style.setProperty('--qubi-card-tilt-y', `${horizontal * 8}deg`)
    robotRef.current?.style.setProperty('--qubi-robot-tilt-x', `${-vertical * 4}deg`)
    robotRef.current?.style.setProperty('--qubi-robot-tilt-y', `${horizontal * 4}deg`)
  }, [reducedMotion, resetTilt])

  useEffect(() => {
    if (reducedMotion) resetTilt()
  }, [reducedMotion, resetTilt])

  const loadCaptions = useCallback(async () => {
    if (captionsLoadedRef.current) return
    captionsLoadedRef.current = true
    const controller = new AbortController()
    captionsAbortRef.current = controller

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}audio/qubion-intro.json`, {
        signal: controller.signal,
      })
      if (!response.ok) return
      captionsRef.current = getValidCues(await response.json())
      const audio = audioRef.current
      if (audio && !audio.paused && !audio.ended) {
        setCaptionText(captionForTime(captionsRef.current, audio.currentTime))
      }
    } catch {
      captionsRef.current = []
    }
  }, [])

  const initializeAudioGraph = useCallback((audio) => {
    if (audioGraphReadyRef.current) return Promise.resolve()
    if (audioGraphSetupRef.current) return audioGraphSetupRef.current

    audioGraphSetupRef.current = (async () => {
      let context
      try {
        const AudioContextConstructor = window.AudioContext || window.webkitAudioContext
        if (!AudioContextConstructor) {
          fakeMouthRef.current = true
          audioGraphReadyRef.current = true
          return
        }

        context = audioContextRef.current
        if (!context) {
          context = new AudioContextConstructor()
          audioContextRef.current = context
        }
        try {
          await context.resume()
        } catch {
          // Use the fake mouth movement if the browser will not resume audio analysis.
        }
        if (context.state !== 'running') {
          fakeMouthRef.current = true
          audioGraphReadyRef.current = true
          return
        }

        if (!sourceRef.current) sourceRef.current = context.createMediaElementSource(audio)
        const analyser = context.createAnalyser()
        analyser.fftSize = 256
        sourceRef.current.connect(analyser)
        analyser.connect(context.destination)
        analyserRef.current = analyser
        samplesRef.current = new Uint8Array(analyser.fftSize)
        audioGraphReadyRef.current = true
      } catch {
        fakeMouthRef.current = true
        try {
          sourceRef.current?.disconnect()
          if (context?.state === 'running') sourceRef.current?.connect(context.destination)
        } catch {
          // Keep the fallback mouth movement even if the audio graph cannot be repaired.
        }
        audioGraphReadyRef.current = true
      }
    })().finally(() => {
      audioGraphSetupRef.current = null
    })

    return audioGraphSetupRef.current
  }, [])

  const startPlayback = useCallback(async ({ manual = false } = {}) => {
    const audio = audioRef.current
    if (!audio || audioUnavailable) return

    if (manual) {
      removeStorage('localStorage', 'qubi-intro-off')
      setAutoplayBlocked(false)
      setCaptionText('')
      try {
        audio.currentTime = 0
      } catch {
        // The audio may not have loaded metadata yet.
      }
    }

    const attempt = ++playbackAttemptRef.current
    void loadCaptions()
    try {
      await audio.play()
      writeStorage('sessionStorage', 'qubi-intro-played', '1')
      if (attempt !== playbackAttemptRef.current || document.visibilityState === 'hidden') {
        audio.pause()
        try {
          audio.currentTime = 0
        } catch {
          // The audio may not have loaded metadata yet.
        }
        return
      }
      setAutoplayBlocked(false)
      await initializeAudioGraph(audio)
    } catch {
      if (attempt === playbackAttemptRef.current) {
        setAutoplayBlocked(true)
        setCaptionText('Press play to hear Qubi')
      }
    }
  }, [audioUnavailable, initializeAudioGraph, loadCaptions])
  startPlaybackRef.current = startPlayback

  const stopPlayback = useCallback(({ remember = false } = {}) => {
    playbackAttemptRef.current += 1
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      try {
        audio.currentTime = 0
      } catch {
        // The audio may not have loaded metadata yet.
      }
    }
    if (remember) writeStorage('localStorage', 'qubi-intro-off', '1')
    setAutoplayBlocked(false)
    setCaptionText(stoppedCaption)
  }, [])
  stopPlaybackRef.current = stopPlayback

  const handleControlClick = () => {
    const audio = audioRef.current
    if (!audio || audioUnavailable) return
    if (!audio.paused && !audio.ended) {
      stopPlayback({ remember: true })
      return
    }
    void startPlayback({ manual: true })
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mediaQuery) return undefined
    const syncPreference = () => setReducedMotion(mediaQuery.matches)
    syncPreference()
    mediaQuery.addEventListener?.('change', syncPreference)
    return () => mediaQuery.removeEventListener?.('change', syncPreference)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleTimeUpdate = () => {
      if (!audio.paused && !audio.ended) {
        setCaptionText(captionForTime(captionsRef.current, audio.currentTime))
      }
    }
    const handleEnded = () => {
      try {
        audio.currentTime = 0
      } catch {
        // The audio may not have loaded metadata yet.
      }
      setIsPlaying(false)
      setCaptionText(stoppedCaption)
    }
    const handleError = () => {
      setAudioUnavailable(true)
      setIsPlaying(false)
      setCaptionText('Audio is not available right now.')
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') stopPlaybackRef.current?.({ remember: true })
    }
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') stopPlaybackRef.current?.()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const autoplayTimer = window.setTimeout(() => {
      if (readStorage('sessionStorage', 'qubi-intro-played') !== null) return
      if (readStorage('localStorage', 'qubi-intro-off') !== null) return
      if (document.visibilityState !== 'visible' || isSaveDataEnabled()) return
      void startPlaybackRef.current?.()
    }, 600)

    return () => {
      window.clearTimeout(autoplayTimer)
      playbackAttemptRef.current += 1
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
      captionsAbortRef.current?.abort()
      audio.pause()
      try {
        audio.currentTime = 0
      } catch {
        // The audio may not have loaded metadata yet.
      }
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !isPlaying || reducedMotion) {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      smoothedLevelRef.current = 0
      setMouthLevel(0)
      return undefined
    }

    const animateMouth = (now) => {
      if (audio.paused || audio.ended) {
        animationFrameRef.current = null
        return
      }

      let targetLevel = 0
      if (audioGraphReadyRef.current && analyserRef.current && !fakeMouthRef.current) {
        try {
          analyserRef.current.getByteTimeDomainData(samplesRef.current)
          let sumSquares = 0
          for (const sample of samplesRef.current) {
            const centeredSample = (sample - 128) / 128
            sumSquares += centeredSample * centeredSample
          }
          const rms = Math.sqrt(sumSquares / samplesRef.current.length)
          targetLevel = rms < 0.025 ? 0 : Math.min(1, (rms - 0.025) * 9)
        } catch {
          fakeMouthRef.current = true
        }
      }
      if (audioGraphReadyRef.current && fakeMouthRef.current) {
        targetLevel = 0.12 + ((Math.sin(now / 190) + 1) * 0.18)
      }

      smoothedLevelRef.current += (targetLevel - smoothedLevelRef.current) * 0.28
      setMouthLevel(smoothedLevelRef.current)
      animationFrameRef.current = requestAnimationFrame(animateMouth)
    }

    animationFrameRef.current = requestAnimationFrame(animateMouth)
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      smoothedLevelRef.current = 0
    }
  }, [isPlaying, reducedMotion])

  return (
    <div className="home-qubi-guide-frame">
      <div
        className={`home-qubi-guide-card${isPlaying ? ' is-speaking' : ''}`}
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
      >
        <div className="home-qubi-avatar-wrap">
          <span className="home-qubi-glow-ring" aria-hidden="true" />
          <div className="home-qubi-shadow" aria-hidden="true" />
          <div className="home-qubi-float">
            <div className="home-qubi-robot-tilt" ref={robotRef}>
              <QubiAvatar mouthLevel={mouthLevel} speaking={isPlaying} />
            </div>
          </div>
          <button
            className={`home-qubi-control${autoplayBlocked ? ' is-pulsing' : ''}`}
            type="button"
            aria-label={isPlaying ? "Stop Qubi's welcome" : "Play Qubi's welcome"}
            onClick={handleControlClick}
            disabled={audioUnavailable}
          >
            {isPlaying ? <Square aria-hidden="true" size={14} /> : <Play aria-hidden="true" size={15} />}
          </button>
        </div>
        <h2 className="home-qubi-chip">Qubi · AI guide</h2>
        <div className="home-qubi-bubble">
          <p className="home-qubi-caption">
            {audioUnavailable ? 'Audio is not available right now.' : captionText || (!isPlaying ? welcomeCaption : '')}
          </p>
        </div>
        <div className="home-qubi-transcript">
          {introTranscript.filter((paragraph) => features.progress || !paragraph.includes('My progress')).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <audio
          ref={audioRef}
          hidden
          aria-hidden="true"
          tabIndex={-1}
          preload="none"
          src={`${import.meta.env.BASE_URL}audio/qubion-intro.mp3`}
        />
      </div>
    </div>
  )
}
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import QubiAvatar from './QubiAvatar.jsx'
import { introTranscript } from '../data/trainer.js'

const idleCaption = 'Press play to hear a one-minute welcome from Qubi.'
const fallbackDuration = 44

function formatTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, '0')}`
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

export default function IntroAudio() {
  const audioRef = useRef(null)
  const audioContextRef = useRef(null)
  const analyserRef = useRef(null)
  const sourceRef = useRef(null)
  const samplesRef = useRef(null)
  const animationFrameRef = useRef(null)
  const captionsLoadedRef = useRef(false)
  const captionsAbortRef = useRef(null)
  const captionsRef = useRef([])
  const fakeMouthRef = useRef(false)
  const smoothedLevelRef = useRef(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioUnavailable, setAudioUnavailable] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(fallbackDuration)
  const [captionText, setCaptionText] = useState('')
  const [mouthLevel, setMouthLevel] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const syncPosition = () => {
      const time = Number.isFinite(audio.currentTime) ? audio.currentTime : 0
      setCurrentTime(time)
      setCaptionText(captionForTime(captionsRef.current, time))
    }

    const stopAnimation = () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      smoothedLevelRef.current = 0
      setMouthLevel(0)
    }

    const animate = (now) => {
      if (audio.paused || audio.ended) {
        animationFrameRef.current = null
        return
      }

      let targetLevel
      if (analyserRef.current && samplesRef.current && !fakeMouthRef.current) {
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

      if (fakeMouthRef.current || !analyserRef.current) {
        targetLevel = 0.12 + ((Math.sin(now / 190) + 1) * 0.18)
      }

      smoothedLevelRef.current += (targetLevel - smoothedLevelRef.current) * 0.28
      setMouthLevel(smoothedLevelRef.current)
      const time = Number.isFinite(audio.currentTime) ? audio.currentTime : 0
      setCurrentTime(time)
      setCaptionText(captionForTime(captionsRef.current, time))
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (animationFrameRef.current === null) {
        animationFrameRef.current = requestAnimationFrame(animate)
      }
    }

    const handlePlay = () => {
      setIsPlaying(true)
      startAnimation()
    }
    const handlePause = () => {
      setIsPlaying(false)
      syncPosition()
      stopAnimation()
    }
    const handleEnded = () => {
      stopAnimation()
      audio.currentTime = 0
      setCurrentTime(0)
      setCaptionText('')
      setIsPlaying(false)
    }
    const handleMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration)
      syncPosition()
    }
    const handleError = () => {
      setAudioUnavailable(true)
      setIsPlaying(false)
      stopAnimation()
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('loadedmetadata', handleMetadata)
    audio.addEventListener('durationchange', handleMetadata)
    audio.addEventListener('timeupdate', syncPosition)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('loadedmetadata', handleMetadata)
      audio.removeEventListener('durationchange', handleMetadata)
      audio.removeEventListener('timeupdate', syncPosition)
      audio.removeEventListener('error', handleError)
      stopAnimation()
      captionsAbortRef.current?.abort()
    }
  }, [])

  const loadCaptions = () => {
    if (captionsLoadedRef.current) return
    captionsLoadedRef.current = true
    const controller = new AbortController()
    captionsAbortRef.current = controller
    fetch(`${import.meta.env.BASE_URL}audio/qubion-intro.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Caption file unavailable')
        return response.json()
      })
      .then((value) => {
        captionsRef.current = getValidCues(value)
        const time = audioRef.current?.currentTime ?? 0
        setCaptionText(captionForTime(captionsRef.current, time))
      })
      .catch(() => {
        captionsRef.current = []
        setCaptionText('')
      })
  }

  const initializeAudioContext = (audio) => {
    if (audioContextRef.current || fakeMouthRef.current) return
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext
    if (!AudioContextConstructor) {
      fakeMouthRef.current = true
      return
    }

    try {
      const context = new AudioContextConstructor()
      audioContextRef.current = context
      const source = context.createMediaElementSource(audio)
      sourceRef.current = source
      const analyser = context.createAnalyser()
      analyser.fftSize = 256
      source.connect(analyser)
      analyser.connect(context.destination)
      analyserRef.current = analyser
      samplesRef.current = new Uint8Array(analyser.fftSize)
    } catch {
      fakeMouthRef.current = true
      try {
        sourceRef.current?.connect(audioContextRef.current.destination)
      } catch {
        // The fallback animation remains available if the audio graph cannot be created.
      }
    }
  }

  const handleToggle = () => {
    const audio = audioRef.current
    if (!audio || audioUnavailable) return
    if (!audio.paused) {
      audio.pause()
      return
    }

    loadCaptions()
    initializeAudioContext(audio)
    if (audioContextRef.current?.state === 'suspended') {
      audioContextRef.current.resume().catch(() => {
        fakeMouthRef.current = true
      })
    }
    const playback = audio.play()
    playback?.catch(() => setIsPlaying(false))
  }

  return (
    <section className="trainer-intro-section" aria-labelledby="trainer-intro-name">
      <div className="wrap">
        <div className="trainer-intro-card">
          <QubiAvatar mouthLevel={mouthLevel} speaking={isPlaying} />
          <div className="trainer-intro-content">
            <div className="trainer-intro-heading">
              <h2 id="trainer-intro-name">Qubi</h2>
              <span className="trainer-intro-chip">AI guide</span>
            </div>
            <p className="trainer-intro-caption">
              {audioUnavailable ? 'Audio is not available right now.' : captionText || (!isPlaying ? idleCaption : '')}
            </p>
            <div className="trainer-intro-controls">
              <button
                className="trainer-intro-play-button"
                type="button"
                onClick={handleToggle}
                disabled={audioUnavailable}
              >
                {isPlaying ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <div className="trainer-intro-progress" aria-hidden="true">
                <span style={{ width: `${duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0}%` }} />
              </div>
              <span className="trainer-intro-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
            <div className="trainer-intro-sr-only">
              {introTranscript.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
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
    </section>
  )
}
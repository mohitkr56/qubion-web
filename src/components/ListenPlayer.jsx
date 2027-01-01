import { useEffect, useMemo, useRef, useState } from 'react'
import { FastForward, Pause, Play, Repeat2, Rewind, SkipBack, SkipForward } from 'lucide-react'

const STORAGE_KEY = 'qubion-listen'
const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 2]

function readSavedPlayback() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (!saved || typeof saved !== 'object') return null
    return {
      ...saved,
      speed: PLAYBACK_SPEEDS.includes(Number(saved.speed)) ? Number(saved.speed) : 1,
    }
  } catch {
    return null
  }
}

function formatTime(seconds) {
  const totalSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`
}

function updateMediaPosition(audio, position, speed) {
  const mediaSession = typeof navigator !== 'undefined' ? navigator.mediaSession : null
  if (!mediaSession?.setPositionState || !Number.isFinite(audio?.duration) || audio.duration <= 0) return

  try {
    mediaSession.setPositionState({
      duration: audio.duration,
      playbackRate: speed,
      position: Math.min(Math.max(0, position), audio.duration),
    })
  } catch {
    // Some browsers expose Media Session without supporting position state.
  }
}

export default function ListenPlayer({ program, playlists }) {
  const firstPlaylist = playlists[0]
  const firstEpisode = firstPlaylist?.episodes[0]
  const [initialSavedPlayback] = useState(readSavedPlayback)
  const [savedPlayback, setSavedPlayback] = useState(initialSavedPlayback)
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(firstPlaylist?.id ?? '')
  const [selectedEpisodeId, setSelectedEpisodeId] = useState(firstEpisode?.id ?? '')
  const [speed, setSpeed] = useState(() => initialSavedPlayback?.speed ?? 1)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(Number(firstEpisode?.seconds) || 0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [sleepMinutes, setSleepMinutes] = useState('0')
  const audioRef = useRef(null)
  const positionRef = useRef(0)
  const lastStoredSecondRef = useRef(-1)
  const pendingSeekRef = useRef(null)
  const shouldAutoplayRef = useRef(false)
  const isPlayingRef = useRef(false)
  const mediaActionsRef = useRef({})

  const currentPlaylist = playlists.find((playlist) => playlist.id === selectedPlaylistId) ?? firstPlaylist
  const currentEpisode = currentPlaylist?.episodes.find((episode) => episode.id === selectedEpisodeId)
    ?? currentPlaylist?.episodes[0]
  const currentEpisodeIndex = currentPlaylist?.episodes.findIndex((episode) => episode.id === currentEpisode?.id) ?? -1
  const displayDuration = Number.isFinite(duration) && duration > 0 ? duration : Number(currentEpisode?.seconds) || 0
  const resumeTarget = useMemo(() => {
    if (!savedPlayback || !(Number(savedPlayback.position) > 0)) return null
    const playlist = playlists.find((item) => item.id === savedPlayback.playlistId)
    const episode = playlist?.episodes.find((item) => item.id === savedPlayback.episodeId)
    return playlist && episode ? { playlist, episode, position: Number(savedPlayback.position) } : null
  }, [playlists, savedPlayback])

  function persistPlayback(nextPosition, { playlist = currentPlaylist, episode = currentEpisode, nextSpeed = speed } = {}) {
    if (!playlist || !episode) return
    const playback = {
      speed: nextSpeed,
      playlistId: playlist.id,
      episodeId: episode.id,
      position: Math.max(0, Number(nextPosition) || 0),
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(playback))
      setSavedPlayback(playback)
      lastStoredSecondRef.current = Math.floor(playback.position)
    } catch {
      // Playback remains available if browser storage is disabled.
    }
  }

  function updatePosition(nextPosition, shouldPersist = false) {
    const next = Math.max(0, Number(nextPosition) || 0)
    positionRef.current = next
    setPosition(next)
    updateMediaPosition(audioRef.current, next, speed)
    if (shouldPersist) persistPlayback(next)
  }

  function play() {
    const audio = audioRef.current
    if (audio) audio.play().catch(() => {})
  }

  function pause() {
    audioRef.current?.pause()
  }

  function seekTo(nextPosition) {
    const audio = audioRef.current
    const maxPosition = Number.isFinite(audio?.duration) ? audio.duration : displayDuration
    const next = Math.min(Math.max(0, Number(nextPosition) || 0), Math.max(0, maxPosition))
    if (audio) {
      try {
        audio.currentTime = next
      } catch {
        // The media may not be seekable until its metadata has loaded.
      }
    }
    updatePosition(next, true)
  }

  function seekBy(seconds) {
    const audio = audioRef.current
    seekTo((audio?.currentTime ?? positionRef.current) + seconds)
  }

  function selectEpisode(playlist, episode, autoplay = true) {
    if (playlist.id === selectedPlaylistId && episode.id === selectedEpisodeId) {
      if (autoplay) play()
      return
    }

    pendingSeekRef.current = 0
    shouldAutoplayRef.current = autoplay
    setSelectedPlaylistId(playlist.id)
    setSelectedEpisodeId(episode.id)
    updatePosition(0)
    persistPlayback(0, { playlist, episode })
  }

  function goToEpisode(direction, autoplay = isPlayingRef.current) {
    if (!currentPlaylist || currentEpisodeIndex < 0) return
    const nextEpisode = currentPlaylist.episodes[currentEpisodeIndex + direction]
    if (nextEpisode) selectEpisode(currentPlaylist, nextEpisode, autoplay)
  }

  function resumeSavedPlayback() {
    if (!resumeTarget) return
    setSpeed(resumeTarget ? (Number(savedPlayback.speed) || 1) : 1)
    pendingSeekRef.current = resumeTarget.position
    shouldAutoplayRef.current = true

    if (resumeTarget.playlist.id === selectedPlaylistId && resumeTarget.episode.id === selectedEpisodeId) {
      const audio = audioRef.current
      if (audio && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(resumeTarget.position, audio.duration)
        updatePosition(audio.currentTime)
        play()
      }
      return
    }

    setSelectedPlaylistId(resumeTarget.playlist.id)
    setSelectedEpisodeId(resumeTarget.episode.id)
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const target = event.target
    if (target instanceof HTMLElement && target.closest('input, select, textarea, [contenteditable="true"]')) return

    if (event.code === 'Space' && !(target instanceof HTMLButtonElement)) {
      event.preventDefault()
      if (isPlayingRef.current) pause()
      else play()
      return
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      seekBy(-10)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      seekBy(10)
    } else if (event.key.toLowerCase() === 'n') {
      event.preventDefault()
      goToEpisode(1)
    } else if (event.key.toLowerCase() === 'p') {
      event.preventDefault()
      goToEpisode(-1)
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentEpisode) return undefined

    audio.pause()
    isPlayingRef.current = false
    setIsPlaying(false)
    positionRef.current = 0
    setPosition(0)
    setDuration(Number(currentEpisode.seconds) || 0)
    audio.load()

    return undefined
  }, [currentEpisode?.id, currentEpisode?.audio])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.playbackRate = speed
  }, [speed])

  useEffect(() => {
    if (sleepMinutes === '0') return undefined
    const timer = window.setTimeout(() => {
      audioRef.current?.pause()
      setSleepMinutes('0')
    }, Number(sleepMinutes) * 60 * 1000)
    return () => window.clearTimeout(timer)
  }, [sleepMinutes])

  useEffect(() => () => {
    audioRef.current?.pause()
  }, [])

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.mediaSession) return undefined
    const mediaSession = navigator.mediaSession
    const actions = ['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward', 'seekto']
    const handlers = {
      play: () => mediaActionsRef.current.play?.(),
      pause: () => mediaActionsRef.current.pause?.(),
      previoustrack: () => mediaActionsRef.current.previous?.(),
      nexttrack: () => mediaActionsRef.current.next?.(),
      seekbackward: (details) => mediaActionsRef.current.seek?.(-(details.seekOffset ?? 10)),
      seekforward: (details) => mediaActionsRef.current.seek?.(details.seekOffset ?? 10),
      seekto: (details) => mediaActionsRef.current.seekTo?.(details.seekTime),
    }

    actions.forEach((action) => {
      try {
        mediaSession.setActionHandler(action, handlers[action])
      } catch {
        // The browser may not support every Media Session action.
      }
    })

    return () => actions.forEach((action) => {
      try {
        mediaSession.setActionHandler(action, null)
      } catch {
        // Ignore unsupported Media Session actions during cleanup.
      }
    })
  }, [])

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.mediaSession || !currentEpisode) return
    if (typeof window.MediaMetadata === 'function') {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: currentEpisode.question || currentEpisode.title,
        artist: 'QUBION Trainer',
        album: currentPlaylist?.title ?? program.name,
        artwork: [{ src: '/brand/logo-mark-256.png', sizes: '256x256', type: 'image/png' }],
      })
    }
  }, [currentEpisode, currentPlaylist, program.name])

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.mediaSession) return
    try {
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
    } catch {
      // Ignore browsers that expose a read-only or partial Media Session API.
    }
  }, [isPlaying])

  mediaActionsRef.current = {
    play,
    pause,
    previous: () => goToEpisode(-1),
    next: () => goToEpisode(1),
    seek: (offset) => seekBy(offset),
    seekTo: (time) => seekTo(time),
  }

  function handleLoadedMetadata(event) {
    const audio = event.currentTarget
    const loadedDuration = Number.isFinite(audio.duration) ? audio.duration : Number(currentEpisode?.seconds) || 0
    setDuration(loadedDuration)

    if (pendingSeekRef.current !== null) {
      const pendingSeek = Math.min(pendingSeekRef.current, loadedDuration || pendingSeekRef.current)
      pendingSeekRef.current = null
      audio.currentTime = pendingSeek
      updatePosition(pendingSeek)
      if (shouldAutoplayRef.current) {
        shouldAutoplayRef.current = false
        audio.play().catch(() => {})
      }
    }
  }

  function handleTimeUpdate(event) {
    const audio = event.currentTarget
    const currentTime = audio.currentTime || 0
    positionRef.current = currentTime
    setPosition(currentTime)
    updateMediaPosition(audio, currentTime, speed)
    const currentSecond = Math.floor(currentTime)
    if (currentSecond !== lastStoredSecondRef.current) persistPlayback(currentTime)
  }

  function handleEnded() {
    const audio = audioRef.current
    if (repeat && audio) {
      audio.currentTime = 0
      updatePosition(0, true)
      audio.play().catch(() => {})
      return
    }

    const nextEpisode = currentPlaylist?.episodes[currentEpisodeIndex + 1]
    if (nextEpisode && currentPlaylist) {
      selectEpisode(currentPlaylist, nextEpisode, true)
    } else {
      isPlayingRef.current = false
      setIsPlaying(false)
      updatePosition(0, true)
    }
  }

  function handlePlay() {
    isPlayingRef.current = true
    setIsPlaying(true)
  }

  function handlePause() {
    isPlayingRef.current = false
    setIsPlaying(false)
  }

  function handleSpeedChange(event) {
    const nextSpeed = Number(event.target.value)
    setSpeed(nextSpeed)
    persistPlayback(positionRef.current, { nextSpeed })
  }

  return (
    <section className="section listen-section" aria-labelledby="listen-player-heading">
      <div className="wrap">
        <div className="listen-player-card">
          <div className="listen-player" onKeyDown={handleKeyDown}>
            <audio
              ref={audioRef}
              className="listen-audio"
              src={currentEpisode.audio}
              preload="metadata"
              aria-label={`Audio for ${currentEpisode.title}`}
              onLoadedMetadata={handleLoadedMetadata}
              onCanPlay={() => {
                if (!shouldAutoplayRef.current) return
                shouldAutoplayRef.current = false
                audioRef.current?.play().catch(() => {})
              }}
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
              onPlay={handlePlay}
              onPause={handlePause}
            />
            <div className="listen-player-topline">
              <div className="listen-player-heading">
                <p className="listen-player-kicker">Now playing</p>
                <h2 id="listen-player-heading">{currentEpisode.title}</h2>
              </div>
              <div className="listen-player-wave" aria-hidden="true">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>

            <div className="listen-transport" role="group" aria-label="Audio controls">
              <button type="button" aria-label="Previous question" onClick={() => goToEpisode(-1)} disabled={currentEpisodeIndex <= 0}>
                <SkipBack aria-hidden="true" />
              </button>
              <button type="button" aria-label="Back 10 seconds" onClick={() => seekBy(-10)}>
                <Rewind aria-hidden="true" />
              </button>
              <button type="button" className="listen-play-button" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={() => (isPlayingRef.current ? pause() : play())}>
                {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
              <button type="button" aria-label="Forward 10 seconds" onClick={() => seekBy(10)}>
                <FastForward aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next question" onClick={() => goToEpisode(1)} disabled={currentEpisodeIndex < 0 || currentEpisodeIndex >= currentPlaylist.episodes.length - 1}>
                <SkipForward aria-hidden="true" />
              </button>
            </div>

            <div className="listen-timeline">
              <input
                type="range"
                min="0"
                max={Math.max(1, Math.floor(displayDuration))}
                value={Math.min(Math.floor(position), Math.max(1, Math.floor(displayDuration)))}
                aria-label="Seek in current question"
                disabled={!displayDuration}
                onChange={(event) => seekTo(Number(event.target.value))}
              />
              <div className="listen-time-labels" aria-hidden="true">
                <span>{formatTime(position)}</span>
                <span>{formatTime(displayDuration)}</span>
              </div>
            </div>

            <div className="listen-options">
              <button type="button" className="listen-toggle" aria-label="Repeat this question" aria-pressed={repeat} onClick={() => setRepeat((value) => !value)}>
                <Repeat2 aria-hidden="true" />
                <span>Repeat</span>
              </button>
              <label>
                <span>Speed</span>
                <select aria-label="Playback speed" value={speed} onChange={handleSpeedChange}>
                  {PLAYBACK_SPEEDS.map((value) => <option key={value} value={value}>{value}x</option>)}
                </select>
              </label>
              <label>
                <span>Sleep timer</span>
                <select aria-label="Sleep timer" value={sleepMinutes} onChange={(event) => setSleepMinutes(event.target.value)}>
                  <option value="0">Off</option>
                  <option value="15">15 min</option>
                  <option value="30">30 min</option>
                  <option value="60">60 min</option>
                </select>
              </label>
            </div>

            {resumeTarget && (
              <button type="button" className="listen-resume" aria-label={`Resume: ${resumeTarget.episode.title}`} onClick={resumeSavedPlayback}>
                Resume: {resumeTarget.episode.title}
              </button>
            )}

            <p className="listen-shortcuts">Keyboard shortcuts: Space play/pause · ←/→ seek 10 seconds · N/P next/previous</p>
            <p className="visually-hidden" aria-live="polite" aria-atomic="true">Now playing: {currentEpisode.question || currentEpisode.title}</p>
          </div>

          <section className="listen-transcript" aria-labelledby="listen-transcript-heading">
            <h2 id="listen-transcript-heading">Transcript</h2>
            <h3>Question</h3>
            <p>{currentEpisode.question || currentEpisode.title}</p>
            <h3>Answer</h3>
            <p>{currentEpisode.answer}</p>
            {currentEpisode.tip && (
              <>
                <h3>Tip</h3>
                <p>{currentEpisode.tip}</p>
              </>
            )}
          </section>
        </div>

        <section className="listen-playlists" aria-label="Interview questions">
          {playlists.map((playlist) => (
            <section key={playlist.id} aria-labelledby={`listen-playlist-${playlist.id}`}>
              <h2 id={`listen-playlist-${playlist.id}`}>{playlist.title}</h2>
              <ul>
                {playlist.episodes.map((episode) => {
                  const isCurrent = playlist.id === selectedPlaylistId && episode.id === selectedEpisodeId
                  return (
                    <li key={episode.id}>
                      <button
                        type="button"
                        aria-label={`Play question: ${episode.title}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={isCurrent ? 'is-current' : undefined}
                        onClick={() => selectEpisode(playlist, episode, true)}
                      >
                        <span>{episode.title}</span>
                        <span>{formatTime(episode.seconds)}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </section>
      </div>
    </section>
  )
}
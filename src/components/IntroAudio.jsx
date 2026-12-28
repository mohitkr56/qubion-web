import { useState } from 'react'
import { introTranscript } from '../data/trainer.js'

export default function IntroAudio() {
  const [audioUnavailable, setAudioUnavailable] = useState(false)
  const [transcriptOpen, setTranscriptOpen] = useState(false)

  return (
    <section className="trainer-intro-section" aria-labelledby="trainer-intro-heading">
      <div className="wrap">
        <div className="trainer-intro-card">
          <div className="trainer-intro-heading">
            <h2 id="trainer-intro-heading">Listen to a 1-minute intro</h2>
            <span className="trainer-intro-voice">Voice: AI generated</span>
          </div>
          {audioUnavailable ? (
            <p className="trainer-intro-error" role="status">Audio is not available right now.</p>
          ) : (
            <audio
              className="trainer-intro-player"
              controls
              preload="none"
              src={`${import.meta.env.BASE_URL}audio/qubion-intro.mp3`}
              aria-label="Listen to the QUBION Trainer intro"
              onError={() => setAudioUnavailable(true)}
            />
          )}
          <button
            className="trainer-intro-transcript-toggle"
            type="button"
            aria-expanded={transcriptOpen}
            aria-controls="trainer-intro-transcript"
            onClick={() => setTranscriptOpen((open) => !open)}
          >
            <span aria-hidden="true">{transcriptOpen ? '−' : '+'}</span>
            Read the transcript
          </button>
          <div
            className="trainer-intro-transcript"
            id="trainer-intro-transcript"
            hidden={!transcriptOpen}
          >
            {introTranscript.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </section>
  )
}
import { FileText } from 'lucide-react'
import { useState } from 'react'
import { features } from '../config/rollout.js'
import { modulePageCopy } from '../data/programs/index.js'
import { pricing } from '../data/pricing.js'
import PaidNotesModal from './PaidNotesModal.jsx'

export default function TopicNotesAction({ topic, topicIndex, program, onNotesOpened }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [opener, setOpener] = useState(null)
  const isPaid = topicIndex >= 2
  const copy = modulePageCopy.detail

  if (!isPaid) {
    if (!topic.notesFile) {
      return (
        <button className="module-topic-action is-disabled" type="button" disabled aria-disabled="true">
          <FileText aria-hidden="true" />
          <span>{copy.notesComingSoon}</span>
        </button>
      )
    }

    return (
      <a
        className="module-topic-action"
        href={`${import.meta.env.BASE_URL}notes/${topic.notesFile}`}
        target="_blank"
        rel="noopener"
        onClick={onNotesOpened}
        aria-label={`Notes: ${topic.title}`}
      >
        <FileText aria-hidden="true" />
        <span>{copy.notes}</span>
      </a>
    )
  }

  if (!features.paidNotes) {
    return (
      <button className="module-topic-action is-disabled" type="button" disabled aria-disabled="true">
        <FileText aria-hidden="true" />
        <span>{copy.notesComingSoon}</span>
      </button>
    )
  }

  return (
    <>
      <button
        className="module-topic-action paid-notes-action"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Get notes for ${topic.title}, from Rs ${pricing.notesRead}`}
        onClick={(event) => {
          setOpener(event.currentTarget)
          setIsModalOpen(true)
        }}
      >
        <FileText aria-hidden="true" />
        <span>Notes · from Rs {pricing.notesRead}</span>
      </button>
      {isModalOpen && (
        <PaidNotesModal
          topic={topic}
          program={program}
          onClose={() => setIsModalOpen(false)}
          returnFocusTo={opener}
        />
      )}
    </>
  )
}
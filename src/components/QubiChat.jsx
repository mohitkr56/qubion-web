import { Bot, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { sendQubiChatMessage } from '../lib/qubiChat.js'

export default function QubiChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [isSending, setIsSending] = useState(false)
  const launcherRef = useRef(null)
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)
  const hasOpenedRef = useRef(false)

  useEffect(() => {
    if (!isOpen) {
      if (hasOpenedRef.current) launcherRef.current?.focus()
      return undefined
    }

    hasOpenedRef.current = true
    inputRef.current?.focus()
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' })
  }, [isOpen, isSending, messages])

  async function handleSubmit(event) {
    event.preventDefault()
    const content = draft.trim()
    if (!content || isSending) return

    const conversation = [...messages, { role: 'user', content }]
    setMessages(conversation)
    setDraft('')
    setIsSending(true)

    try {
      const reply = await sendQubiChatMessage(conversation)
      setMessages((current) => [...current, { role: 'assistant', content: reply }])
    } catch {
      setMessages((current) => [...current, {
        role: 'assistant',
        content: 'QUBI AI is temporarily unavailable. Please try again in a little while.',
      }])
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      {isOpen && (
        <section id="qubi-chat-panel" className="qubi-chat-panel" role="dialog" aria-modal="false" aria-labelledby="qubi-chat-title">
          <header className="qubi-chat-header">
            <span className="qubi-chat-mark" aria-hidden="true"><Bot /></span>
            <div className="qubi-chat-heading">
              <h2 id="qubi-chat-title">QUBI AI Chat</h2>
              <p>Your QUBION assistant</p>
            </div>
            <button className="qubi-chat-close" type="button" aria-label="Close QUBI AI Chat" onClick={() => setIsOpen(false)}>
              <X aria-hidden="true" />
            </button>
          </header>

          <div className="qubi-chat-messages" role="log" aria-live="polite" aria-relevant="additions text">
            {messages.length === 0 ? (
              <div className="qubi-chat-empty">
                <span className="qubi-chat-empty-mark" aria-hidden="true"><Bot /></span>
                <h3>How can I help?</h3>
                <p>Ask about Java, programming, web development, SQL, IT learning, or QUBION.</p>
              </div>
            ) : messages.map((message, index) => (
              <div className={`qubi-chat-message is-${message.role}`} key={`${message.role}-${index}`}>
                {message.content}
              </div>
            ))}
            {isSending && <p className="qubi-chat-typing" role="status">QUBI is thinking…</p>}
            <div ref={messagesEndRef} />
          </div>

          <form className="qubi-chat-compose" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              aria-label="Message QUBI AI"
              autoComplete="off"
              maxLength={1000}
              placeholder="Ask QUBI a question…"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button className="qubi-chat-send" type="submit" aria-label="Send message" disabled={!draft.trim() || isSending}>
              <Send aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        className="qubi-chat-launcher"
        type="button"
        aria-label={isOpen ? 'Close QUBI AI Chat' : 'Open QUBI AI Chat'}
        aria-expanded={isOpen}
        aria-controls="qubi-chat-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        <Bot aria-hidden="true" />
      </button>
    </>
  )
}
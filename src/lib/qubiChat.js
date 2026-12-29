const chatApiUrl = import.meta.env.VITE_QUBI_CHAT_API_URL?.trim()

export async function sendQubiChatMessage(messages) {
  if (!chatApiUrl) {
    return 'QUBI AI is not connected just yet. Please check back soon.'
  }

  const response = await fetch(chatApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })

  if (!response.ok) throw new Error('QUBI AI request failed.')

  const result = await response.json()
  if (typeof result.reply !== 'string' || !result.reply.trim()) {
    throw new Error('QUBI AI returned an empty reply.')
  }

  return result.reply.trim()
}
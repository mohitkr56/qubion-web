export async function sendQubiChatMessage(messages) {
  const { default: supabase } = await import('./supabase.js')
  if (!supabase) throw new Error('QUBI AI is not configured.')

  const { data, error } = await supabase.functions.invoke('qubi-chat', {
    body: { messages: messages.slice(-20) },
  })

  if (error) throw new Error('QUBI AI request failed.')
  if (typeof data?.reply !== 'string' || !data.reply.trim()) throw new Error('QUBI AI returned an empty reply.')

  return data.reply.trim()
}
export default function TrainerIdentity({ trainer, label = 'Trainer:', compact = false, showBio = false }) {
  if (!trainer?.name) return null

  const initials = trainer.name
    .replace(/^Mr\.?\s*/i, '')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div className={`trainer-identity${compact ? ' is-compact' : ''}`}>
      {trainer.photo ? (
        <img className="trainer-identity-avatar" src={trainer.photo} alt={trainer.name} />
      ) : (
        <span className="trainer-identity-avatar" aria-hidden="true">{initials}</span>
      )}
      <p><span>{label}</span> <strong>{trainer.name}</strong></p>
      {showBio && trainer.bio && (
        <div className="trainer-about-block">
          <h2>About the trainer</h2>
          <p>{trainer.bio}</p>
        </div>
      )}
    </div>
  )
}
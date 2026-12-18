import { useState } from 'react'
import content from '../content.js'

const storageKey = 'premium-ib-waitlist'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

function readStoredEmails() {
  let serializedEmails

  try {
    serializedEmails = window.localStorage.getItem(storageKey)
  } catch {
    return null
  }

  if (serializedEmails === null) {
    return []
  }

  let parsedEmails

  try {
    parsedEmails = JSON.parse(serializedEmails)
  } catch {
    return null
  }

  if (!Array.isArray(parsedEmails)) {
    return null
  }

  return [
    ...new Set(
      parsedEmails
        .filter((email) => typeof email === 'string')
        .map(normalizeEmail)
        .filter((email) => emailPattern.test(email)),
    ),
  ]
}

function getInitialStorageState() {
  const storedEmails = readStoredEmails()

  return {
    emails: storedEmails ?? [],
    storageError: storedEmails === null,
  }
}

function Waitlist() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(null)
  const [storageState, setStorageState] = useState(getInitialStorageState)
  const { emails, storageError } = storageState

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = normalizeEmail(email)

    if (!emailPattern.test(normalizedEmail)) {
      setMessage({ text: content.waitlist.error, type: 'error' })
      return
    }

    const nextEmails = emails.includes(normalizedEmail)
      ? emails
      : [...emails, normalizedEmail]

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextEmails))
    } catch {
      setStorageState((currentState) => ({
        ...currentState,
        storageError: true,
      }))
      setMessage(null)
      return
    }

    setStorageState({ emails: nextEmails, storageError: false })
    setMessage({ text: content.waitlist.done, type: 'success' })
    setEmail('')
  }

  return (
    <section
      className="waitlist-section"
      id="waitlist"
      aria-labelledby="waitlist-title"
    >
      <div className="waitlist-section__inner">
        <p className="eyebrow">{content.waitlist.eyebrow}</p>
        <h2 id="waitlist-title">{content.waitlist.title}</h2>
        <p className="waitlist-section__description">
          {content.waitlist.description}
        </p>
        <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
          <label className="waitlist-form__label" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <div className="waitlist-form__controls">
            <input
              autoComplete="email"
              className="waitlist-form__input"
              id="waitlist-email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.waitlist.emailPlaceholder}
              type="email"
              value={email}
            />
            <button className="button button--primary" type="submit">
              {content.waitlist.submit}
            </button>
          </div>
        </form>
        {storageError && (
          <p className="waitlist-message waitlist-message--error" role="alert">
            {content.waitlist.storageError}
          </p>
        )}
        {message && (
          <p
            className={`waitlist-message waitlist-message--${message.type}`}
            role={message.type === 'error' ? 'alert' : 'status'}
          >
            {message.text}
          </p>
        )}
        <p className="waitlist-section__count">
          {content.waitlist.countLabel.replace('{count}', String(emails.length))}
        </p>
        <p className="waitlist-section__privacy">
          {content.waitlist.privacyNotice}
        </p>
      </div>
    </section>
  )
}

export default Waitlist

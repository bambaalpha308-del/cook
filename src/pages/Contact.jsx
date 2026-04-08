import { useState } from 'react'
import styles from './Contact.module.css'

function Contact() {
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!email || !subject || !message) return

    console.log({ email, subject, message })
    setSent(true)

    // Reset form after 3s
    setTimeout(() => {
      setSent(false)
      setEmail('')
      setSubject('')
      setMessage('')
    }, 3000)
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Contactez-nous</h1>
        <p className={styles.subtitle}>
          Une question, une suggestion de recette ? On adore avoir de vos nouvelles.
        </p>

        {sent ? (
          <div className={styles.successBox}>
            <span>🎉</span>
            <p>Message envoyé ! Merci pour votre message.</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                className={styles.input}
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Sujet</label>
              <input
                className={styles.input}
                type="text"
                placeholder="Ex : Suggestion de recette"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <textarea
                className={styles.textarea}
                rows="5"
                placeholder="Votre message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button className={styles.submitBtn} type="submit">
              Envoyer le message 🍴
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Contact

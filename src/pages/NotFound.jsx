import { NavLink } from 'react-router-dom'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <span className={styles.emoji}>🍳</span>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Recette introuvable !</h2>
        <p className={styles.text}>
          Cette page n'existe pas dans notre carnet de recettes.
          Peut-être avez-vous mal orthographié l'adresse ?
        </p>
        <NavLink to="/" className={styles.homeBtn}>
          ← Retour à l'accueil
        </NavLink>
      </div>
    </div>
  )
}

export default NotFound

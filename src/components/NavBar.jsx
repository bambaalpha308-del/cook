import { NavLink } from 'react-router-dom'
import styles from './NavBar.module.css'

function NavBar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🍽️</span>
        <span className={styles.logoText}>CookBook</span>
      </div>
      <div className={styles.links}>
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Accueil
        </NavLink>
        <NavLink
          to="/recipes"
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Recettes
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  )
}

export default NavBar

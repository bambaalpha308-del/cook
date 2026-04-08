import styles from './RecipeCard.module.css'

function RecipeCard(props) {
  return (
    <div className={styles.card}>
      <div className={styles.emoji}>{props.emoji}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{props.name}</h3>
        <p className={styles.category}>{props.category}</p>
        <p className={styles.time}>⏱ {props.time}</p>
        <p className={styles.description}>{props.description}</p>
      </div>
    </div>
  )
}

export default RecipeCard

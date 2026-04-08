import styles from './TipCard.module.css'

function TipCard(props) {
  return (
    <div className={styles.tip}>
      <span className={styles.icon}>{props.icon}</span>
      <div>
        <h4 className={styles.title}>{props.title}</h4>
        <p className={styles.text}>{props.text}</p>
      </div>
    </div>
  )
}

export default TipCard

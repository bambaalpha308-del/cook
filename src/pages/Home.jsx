import { useState } from 'react'
import RecipeCard from '../components/RecipeCard'
import TipCard from '../components/TipCard'
import styles from './Home.module.css'

const featuredRecipes = [
  {
    name: 'Tarte Tatin',
    emoji: '🥧',
    category: 'Dessert',
    time: '45 min',
    description: 'La célèbre tarte aux pommes caramélisées, renversée et croustillante.',
  },
  {
    name: 'Ratatouille',
    emoji: '🫕',
    category: 'Plat principal',
    time: '1h00',
    description: 'Légumes mijotés en couches fines, herbes de Provence, huile d\'olive.',
  },
  {
    name: 'Crème brûlée',
    emoji: '🍮',
    category: 'Dessert',
    time: '30 min',
    description: 'Onctueuse à la vanille, avec sa croûte de sucre caramélisé craquante.',
  },
]

const tips = [
  { icon: '🧂', title: 'Sel en fin de cuisson', text: 'Pour les viandes, salez toujours après la cuisson afin de conserver les sucs.' },
  { icon: '🔥', title: 'Poêle bien chaude', text: 'Une poêle trop froide fait bouillir les aliments plutôt que de les saisir.' },
]

function Home() {
  const [showRecipes, setShowRecipes] = useState(true)
  const [favoriteCount, setFavoriteCount] = useState(0)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Bienvenue dans<br /><em>CookBook</em></h1>
        <p className={styles.heroSub}>Des recettes authentiques, des astuces de chef, une passion pour la cuisine.</p>
        <div className={styles.counter}>
          <span>❤️ Recettes favorites : <strong>{favoriteCount}</strong></span>
          <button className={styles.btnPrimary} onClick={() => setFavoriteCount(favoriteCount + 1)}>+ Ajouter un favori</button>
          <button className={styles.btnSecondary} onClick={() => setFavoriteCount(Math.max(0, favoriteCount - 1))}>- Retirer</button>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Recettes du moment</h2>
          <button
            className={styles.toggleBtn}
            onClick={() => setShowRecipes(!showRecipes)}
          >
            {showRecipes ? 'Masquer' : 'Afficher'}
          </button>
        </div>
        {showRecipes && (
          <div className={styles.cardGrid}>
            {featuredRecipes.map((recipe, index) => (
              <RecipeCard
                key={index}
                name={recipe.name}
                emoji={recipe.emoji}
                category={recipe.category}
                time={recipe.time}
                description={recipe.description}
              />
            ))}
          </div>
        )}
      </section>

      <section className={styles.section}>
        <h2>Astuces du chef</h2>
        <div className={styles.tipsGrid}>
          {tips.map((tip, index) => (
            <TipCard key={index} icon={tip.icon} title={tip.title} text={tip.text} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

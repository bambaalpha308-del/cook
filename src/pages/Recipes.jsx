import { useState, useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'
import styles from './Recipes.module.css'

const allRecipes = [
  { name: 'Bouillabaisse', emoji: '🦞', category: 'Plat principal', time: '1h30', description: 'Soupe de poissons marseillaise aux épices, safran et rouille.' },
  { name: 'Quiche Lorraine', emoji: '🥚', category: 'Entrée', time: '50 min', description: 'Tarte salée à la crème, lardons fumés et gruyère râpé.' },
  { name: 'Coq au Vin', emoji: '🍗', category: 'Plat principal', time: '2h00', description: 'Poulet mijoté au vin rouge avec champignons et lardons.' },
  { name: 'Soufflé au Chocolat', emoji: '🍫', category: 'Dessert', time: '35 min', description: 'Délicat et aérien, à déguster immédiatement à la sortie du four.' },
  { name: 'Vichyssoise', emoji: '🥣', category: 'Entrée', time: '40 min', description: 'Velouté de poireau et pommes de terre, servi frais.' },
  { name: 'Madeleine de Commercy', emoji: '🧁', category: 'Dessert', time: '25 min', description: 'Petits gâteaux moelleux au citron et beurre noisette.' },
]

function Recipes() {
  const [filter, setFilter] = useState('Tous')
  const [quote, setQuote] = useState(null)
  const [loadingQuote, setLoadingQuote] = useState(true)

  // useEffect avec [] pour éviter les appels infinis (bug corrigé vs ton code)
  useEffect(() => {
    fetch('https://api.quotable.io/random?tags=inspirational')
      .then(res => res.json())
      .then(data => {
        setQuote(data.content)
        setLoadingQuote(false)
      })
      .catch(() => {
        setQuote('La cuisine, c\'est l\'art de transformer des ingrédients simples en émotions.')
        setLoadingQuote(false)
      })
  }, [])

  const categories = ['Tous', 'Entrée', 'Plat principal', 'Dessert']

  const filtered = filter === 'Tous'
    ? allRecipes
    : allRecipes.filter(r => r.category === filter)

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Nos Recettes</h1>

      <div className={styles.quoteBox}>
        {loadingQuote
          ? <p className={styles.quoteText}>Chargement...</p>
          : <p className={styles.quoteText}>« {quote} »</p>
        }
      </div>

      <div className={styles.filters}>
        {categories.map(cat => (
          <button
            key={cat}
            className={filter === cat ? `${styles.filterBtn} ${styles.activeFilter}` : styles.filterBtn}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((recipe, index) => (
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
    </div>
  )
}

export default Recipes

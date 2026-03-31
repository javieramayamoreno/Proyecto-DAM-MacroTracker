import { useState } from 'react'
import { useSelector } from 'react-redux'
import IngredientCard from '../components/ingredientComponents/IngredientCard'
import macroLogo from '../assets/images/macroRight.png'
import '../styles/Home.css'

function Home() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)
  const ingredients = useSelector((state) => state.ingredients.items)

  const handleSearch = () => {
    const match = ingredients.find((ing) =>
      ing.name.toLowerCase().includes(query.trim().toLowerCase())
    )
    setResult(match || null)
  }

  const handleReset = () => {
    setQuery('')
    setResult(null)
  }

  return (
    <div className="home-page">
      <img src={macroLogo} alt="Macro Logo" className="home-logo" />
      <h1 className="home-title">Welcome to Macro!</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search ingredient by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="search-result">
        {result ? (
          <IngredientCard ingredient={result} onEdit={() => {}} onDelete={() => {}} />
        ) : (
          query && <p>No matching ingredient found.</p>
        )}
      </div>
    </div>
  )
}

export default Home

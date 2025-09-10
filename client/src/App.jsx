import { useEffect, useState } from 'react'
import './index.css'

function App() {
  const [data, setData] = useState(0)
  async function loadData(){
    try{
      const res = await fetch('http://localhost:3000/api')
      const jsonData = await res.json()
      setData(jsonData)
    } catch(err){
      setData(-10)
    }
  }
  useEffect(() => { loadData() }, [])
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">Recipe World</div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {data!=0 ? data==-10 ? (
        <div className="error">
          <h2>Unable to fetch</h2>
          <button onClick={loadData}>Try Again</button>
        </div>
      ) : (
        <main className="content">
          <section className="grid">
            {data.flat().map((rec, idx) => (
              <article key={idx} className="card">
                <div className="card-image">
                  <img src={rec?.image} alt={rec?.name} />
                </div>
                <div className="card-body">
                  <h3 className="title">{rec?.name}</h3>
                  <div className="meta"><span>Cuisine:</span> {rec?.cuisine}</div>
                  <div className="meta"><span>Prep:</span> {rec?.prepTimeMinutes} min <span className="sep">•</span> <span>Cook:</span> {rec?.cookTimeMinutes} min</div>
                  <div className="meta"><span>Servings:</span> {rec?.savings ?? rec?.servings ?? 0}</div>
                  <div className="rating"><span>Rating:</span> {rec?.rating} <span className="muted">({rec?.reviewCount})</span></div>
                  <div className="tags">
                    {(rec?.tags || []).slice(0,4).map((t, i) => (
                      <span key={i} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </section>
          <div className="pagination">
            <button className="page" disabled>1</button>
            <button className="page">2</button>
            <button className="page">3</button>
            <button className="page">4</button>
            <button className="page">5</button>
          </div>
        </main>
      ) : (
        <div className="loading">Loading...</div>
      )}
      <footer className="footer">
        <div className="footer-brand">RecipeWorld</div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">Recipes</a>
          <a href="#contact">About</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  )
}

export default App

import React, { useState } from 'react'
import './App.css'

const dishes = [
  { id: 1, name: "Cacio e Pepe", emoji: "🍝", region: "Rome", description: "Simple perfection - pecorino, black pepper, pasta water magic", price: 18, spicy: false },
  { id: 2, name: "Osso Buco", emoji: "🍖", region: "Milan", description: "Braised veal shanks in white wine with gremolata", price: 34, spicy: false },
  { id: 3, name: "Arancini", emoji: "🍙", region: "Sicily", description: "Golden fried risotto balls stuffed with ragù and mozzarella", price: 12, spicy: false },
  { id: 4, name: "Puttanesca", emoji: "🍅", region: "Naples", description: "Bold tomato sauce with olives, capers, and anchovies", price: 16, spicy: true },
  { id: 5, name: "Carbonara", emoji: "🥓", region: "Rome", description: "Guanciale, egg yolk, pecorino - no cream, ever", price: 19, spicy: false },
  { id: 6, name: "Burrata", emoji: "🧀", region: "Puglia", description: "Creamy fresh mozzarella with stracciatella center", price: 14, spicy: false },
  { id: 7, name: "Bistecca Fiorentina", emoji: "🥩", region: "Tuscany", description: "Massive T-bone, charred outside, ruby inside", price: 52, spicy: false },
  { id: 8, name: "Tiramisu", emoji: "☕", region: "Veneto", description: "Espresso-soaked ladyfingers with mascarpone cloud", price: 11, spicy: false },
  { id: 9, name: "Frutti di Mare", emoji: "🦐", region: "Amalfi", description: "Fresh seafood medley over linguine", price: 28, spicy: false },
  { id: 10, name: "Nduja Pizza", emoji: "🍕", region: "Calabria", description: "Spicy spreadable salami on crispy wood-fired dough", price: 22, spicy: true },
  { id: 11, name: "Panna Cotta", emoji: "🍮", region: "Piedmont", description: "Silky vanilla cream with berry compote", price: 10, spicy: false },
  { id: 12, name: "Ribollita", emoji: "🥣", region: "Tuscany", description: "Hearty bread soup with cannellini and cavolo nero", price: 14, spicy: false },
]

const regions = ["All", "Rome", "Milan", "Sicily", "Naples", "Puglia", "Tuscany", "Veneto", "Amalfi", "Calabria", "Piedmont"]

function App() {
  const [selectedRegion, setSelectedRegion] = useState("All")
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const filteredDishes = selectedRegion === "All"
    ? dishes
    : dishes.filter(d => d.region === selectedRegion)

  const addToCart = (dish) => {
    const existing = cart.find(item => item.id === dish.id)
    if (existing) {
      setCart(cart.map(item =>
        item.id === dish.id ? {...item, qty: item.qty + 1} : item
      ))
    } else {
      setCart([...cart, {...dish, qty: 1}])
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta
        return newQty > 0 ? {...item, qty: newQty} : item
      }
      return item
    }).filter(item => item.qty > 0))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">👵🏻</span>
          <span className="brand-text">Nonna's Kitchen</span>
        </div>
        <button className="cart-button" onClick={() => setShowCart(!showCart)}>
          🛒 <span className="cart-badge">{cartCount}</span>
        </button>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Mangia Bene, Vivi Bene</h1>
          <p>Authentic Italian recipes passed down through generations. Every dish tells a story.</p>
        </div>
        <div className="hero-decoration">
          <span className="float-item f1">🍷</span>
          <span className="float-item f2">🫒</span>
          <span className="float-item f3">🧄</span>
          <span className="float-item f4">🌿</span>
        </div>
      </header>

      <section className="menu-section">
        <h2>Il Menu</h2>
        <div className="region-filters">
          {regions.map(region => (
            <button
              key={region}
              className={`filter-btn ${selectedRegion === region ? 'active' : ''}`}
              onClick={() => setSelectedRegion(region)}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="dishes-grid">
          {filteredDishes.map(dish => (
            <div key={dish.id} className="dish-card">
              <div className="dish-emoji">{dish.emoji}</div>
              <div className="dish-region">{dish.region}</div>
              <h3 className="dish-name">{dish.name}</h3>
              {dish.spicy && <span className="spicy-badge">🌶️ Spicy</span>}
              <p className="dish-description">{dish.description}</p>
              <div className="dish-footer">
                <span className="dish-price">€{dish.price}</span>
                <button className="add-btn" onClick={() => addToCart(dish)}>
                  Aggiungi
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-content">
          <h2>La Nostra Storia</h2>
          <p>In 1952, Nonna Maria opened a tiny trattoria in the hills of Umbria with nothing but her mother's recipes and an iron will. Three generations later, we still cook with the same passion, the same ingredients, the same love.</p>
          <p className="story-quote">"La cucina è amore reso visibile"</p>
        </div>
      </section>

      <footer className="footer">
        <p>🇮🇹 Made with amore in Italia</p>
      </footer>

      {/* Cart Sidebar */}
      <div className={`cart-overlay ${showCart ? 'show' : ''}`} onClick={() => setShowCart(false)} />
      <aside className={`cart-sidebar ${showCart ? 'show' : ''}`}>
        <div className="cart-header">
          <h3>Il Tuo Ordine</h3>
          <button className="close-btn" onClick={() => setShowCart(false)}>×</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Il carrello è vuoto 🍽️</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <span className="item-emoji">{item.emoji}</span>
                <div className="item-details">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">€{item.price * item.qty}</span>
                </div>
                <div className="item-controls">
                  <button onClick={() => updateQty(item.id, -1)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Totale:</span>
              <span>€{total}</span>
            </div>
            <button className="checkout-btn">Ordina Ora</button>
          </div>
        )}
      </aside>
    </div>
  )
}

export default App

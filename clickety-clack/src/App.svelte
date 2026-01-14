<script>
  let typewriters = [
    { id: 1, name: "Olympia SM9", year: 1969, origin: "Germany", condition: "Excellent", price: 425, color: "Seafoam Green", description: "The Rolls-Royce of typewriters. Buttery smooth action, perfect for novelists.", image: "🖨️" },
    { id: 2, name: "Hermes 3000", year: 1972, origin: "Switzerland", condition: "Good", price: 380, color: "Mint", description: "Swiss precision engineering. The favorite of journalists worldwide.", image: "⌨️" },
    { id: 3, name: "Royal Quiet De Luxe", year: 1955, origin: "USA", condition: "Very Good", price: 295, color: "Gray", description: "Hemingway's choice. Solid American craftsmanship.", image: "📠" },
    { id: 4, name: "Olivetti Lettera 32", year: 1963, origin: "Italy", condition: "Excellent", price: 350, color: "Red", description: "Italian design icon. Compact, stylish, and surprisingly capable.", image: "🔴" },
    { id: 5, name: "Smith Corona Silent Super", year: 1958, origin: "USA", condition: "Good", price: 225, color: "Two-tone Green", description: "Whisper-quiet typing for late night writers.", image: "🟢" },
    { id: 6, name: "Underwood No. 5", year: 1910, origin: "USA", condition: "Fair", price: 475, color: "Black", description: "The grandfather of modern typewriters. A true antique.", image: "🖤" },
    { id: 7, name: "Brother Deluxe 1350", year: 1970, origin: "Japan", condition: "Excellent", price: 185, color: "Blue", description: "Reliable Japanese quality at an affordable price.", image: "🔵" },
    { id: 8, name: "Remington Noiseless", year: 1932, origin: "USA", condition: "Very Good", price: 395, color: "Black/Gold", description: "Art Deco masterpiece. Nearly silent operation.", image: "✨" },
    { id: 9, name: "Adler Tippa", year: 1967, origin: "Germany", condition: "Excellent", price: 265, color: "White", description: "Ultra-portable. Perfect for writers on the go.", image: "⚪" },
    { id: 10, name: "Corona 3 Folding", year: 1917, origin: "USA", condition: "Good", price: 320, color: "Black", description: "WWI era portable. Folds flat for carrying.", image: "📦" },
  ]

  let sortBy = "name"
  let filterCondition = "All"
  let cart = []
  let showCart = false
  let typedText = ""
  let isTyping = false

  const conditions = ["All", "Excellent", "Very Good", "Good", "Fair"]

  $: filteredTypewriters = typewriters
    .filter(t => filterCondition === "All" || t.condition === filterCondition)
    .sort((a, b) => {
      if (sortBy === "price") return a.price - b.price
      if (sortBy === "year") return b.year - a.year
      return a.name.localeCompare(b.name)
    })

  $: cartTotal = cart.reduce((sum, item) => sum + item.price, 0)

  function addToCart(typewriter) {
    if (!cart.find(item => item.id === typewriter.id)) {
      cart = [...cart, typewriter]
      simulateTyping(`${typewriter.name} added!`)
    }
  }

  function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id)
  }

  function simulateTyping(text) {
    typedText = ""
    isTyping = true
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        typedText += text[i]
        i++
      } else {
        isTyping = false
        clearInterval(interval)
        setTimeout(() => typedText = "", 2000)
      }
    }, 50)
  }
</script>

<main>
  <nav>
    <div class="brand">
      <span class="brand-icon">⌨️</span>
      <span class="brand-name">Clickety Clack</span>
    </div>
    <button class="cart-btn" on:click={() => showCart = !showCart}>
      🛒 ({cart.length})
    </button>
  </nav>

  <header class="hero">
    <div class="paper-bg">
      <h1>VINTAGE TYPEWRITERS</h1>
      <p class="tagline">For Writers Who Mean Business</p>
      <p class="typed-line">{typedText}<span class="cursor" class:blink={!isTyping}>|</span></p>
    </div>
  </header>

  <section class="controls">
    <div class="control-group">
      <label>Sort by:</label>
      <select bind:value={sortBy}>
        <option value="name">Name</option>
        <option value="price">Price</option>
        <option value="year">Year</option>
      </select>
    </div>
    <div class="control-group">
      <label>Condition:</label>
      <select bind:value={filterCondition}>
        {#each conditions as condition}
          <option value={condition}>{condition}</option>
        {/each}
      </select>
    </div>
  </section>

  <section class="inventory">
    <h2>// INVENTORY //</h2>
    <div class="typewriter-grid">
      {#each filteredTypewriters as tw (tw.id)}
        <div class="typewriter-card">
          <div class="tw-image">{tw.image}</div>
          <div class="tw-color" style="background-color: {tw.color === 'Black' ? '#333' : tw.color === 'Gray' ? '#888' : tw.color === 'Seafoam Green' ? '#71b1a1' : tw.color === 'Mint' ? '#98ff98' : tw.color === 'Red' ? '#c41e3a' : tw.color === 'Two-tone Green' ? '#4a7c59' : tw.color === 'Blue' ? '#4169e1' : tw.color === 'Black/Gold' ? '#333' : tw.color === 'White' ? '#f5f5f5' : '#333'}"></div>
          <h3>{tw.name}</h3>
          <p class="tw-meta">{tw.year} • {tw.origin}</p>
          <p class="tw-condition">Condition: {tw.condition}</p>
          <p class="tw-description">{tw.description}</p>
          <div class="tw-footer">
            <span class="tw-price">${tw.price}</span>
            <button
              class="add-btn"
              on:click={() => addToCart(tw)}
              disabled={cart.find(item => item.id === tw.id)}
            >
              {cart.find(item => item.id === tw.id) ? 'In Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section class="about">
    <h2>WHY TYPEWRITERS?</h2>
    <div class="reasons">
      <div class="reason">
        <span>🧘</span>
        <h3>Focus</h3>
        <p>No notifications. No tabs. Just you and your words.</p>
      </div>
      <div class="reason">
        <span>📜</span>
        <h3>Permanence</h3>
        <p>Every keystroke commits to paper. Write with intention.</p>
      </div>
      <div class="reason">
        <span>🎵</span>
        <h3>The Sound</h3>
        <p>That satisfying click-clack is pure creative ASMR.</p>
      </div>
      <div class="reason">
        <span>🏛️</span>
        <h3>History</h3>
        <p>Own a piece of literary heritage.</p>
      </div>
    </div>
  </section>

  <footer>
    <p>Clickety Clack Typewriter Co. — Making writers analog since 2020</p>
  </footer>

  <!-- Cart Sidebar -->
  {#if showCart}
    <div class="cart-overlay" on:click={() => showCart = false}></div>
    <aside class="cart-sidebar">
      <div class="cart-header">
        <h3>Your Cart</h3>
        <button on:click={() => showCart = false}>×</button>
      </div>
      <div class="cart-items">
        {#if cart.length === 0}
          <p class="empty-cart">Your cart is empty...</p>
        {:else}
          {#each cart as item (item.id)}
            <div class="cart-item">
              <span>{item.image}</span>
              <div class="cart-item-info">
                <span class="cart-item-name">{item.name}</span>
                <span class="cart-item-price">${item.price}</span>
              </div>
              <button class="remove-btn" on:click={() => removeFromCart(item.id)}>×</button>
            </div>
          {/each}
        {/if}
      </div>
      {#if cart.length > 0}
        <div class="cart-footer">
          <div class="cart-total">
            <span>Total:</span>
            <span>${cartTotal}</span>
          </div>
          <button class="checkout-btn">Checkout</button>
        </div>
      {/if}
    </aside>
  {/if}
</main>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :global(body) {
    font-family: 'Courier Prime', monospace;
    background: #f4f1ea;
    color: #333;
    line-height: 1.6;
  }

  main {
    min-height: 100vh;
  }

  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 5%;
    background: #333;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .brand-icon {
    font-size: 1.5rem;
  }

  .brand-name {
    font-family: 'Special Elite', cursive;
    font-size: 1.5rem;
    color: #f4f1ea;
  }

  .cart-btn {
    background: #c41e3a;
    border: none;
    color: white;
    padding: 0.5rem 1rem;
    font-family: 'Courier Prime', monospace;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.3s;
  }

  .cart-btn:hover {
    background: #a01830;
  }

  /* Hero */
  .hero {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8rem 5% 4rem;
    background: #333;
  }

  .paper-bg {
    background: #f4f1ea;
    padding: 3rem 4rem;
    box-shadow: 5px 5px 0 #222;
    text-align: center;
    max-width: 600px;
    position: relative;
  }

  .paper-bg::before {
    content: '';
    position: absolute;
    left: 2rem;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #c41e3a;
    opacity: 0.3;
  }

  .hero h1 {
    font-family: 'Special Elite', cursive;
    font-size: 3rem;
    margin-bottom: 0.5rem;
    color: #333;
  }

  .tagline {
    font-size: 1.25rem;
    color: #666;
    margin-bottom: 1.5rem;
  }

  .typed-line {
    font-size: 1.1rem;
    color: #c41e3a;
    min-height: 1.5em;
  }

  .cursor {
    opacity: 1;
  }

  .cursor.blink {
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }

  /* Controls */
  .controls {
    display: flex;
    justify-content: center;
    gap: 2rem;
    padding: 2rem 5%;
    background: #e8e4db;
    flex-wrap: wrap;
  }

  .control-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .control-group label {
    font-weight: 700;
  }

  .control-group select {
    padding: 0.5rem 1rem;
    font-family: 'Courier Prime', monospace;
    border: 2px solid #333;
    background: #f4f1ea;
    cursor: pointer;
  }

  /* Inventory */
  .inventory {
    padding: 4rem 5%;
    max-width: 1400px;
    margin: 0 auto;
  }

  .inventory h2 {
    font-family: 'Special Elite', cursive;
    font-size: 2rem;
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
  }

  .typewriter-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }

  .typewriter-card {
    background: white;
    border: 2px solid #333;
    padding: 1.5rem;
    transition: all 0.3s;
    position: relative;
  }

  .typewriter-card:hover {
    transform: translate(-5px, -5px);
    box-shadow: 5px 5px 0 #333;
  }

  .tw-image {
    font-size: 3rem;
    text-align: center;
    padding: 1.5rem;
    background: #f4f1ea;
    margin-bottom: 1rem;
  }

  .tw-color {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid #333;
    position: absolute;
    top: 1rem;
    right: 1rem;
  }

  .typewriter-card h3 {
    font-family: 'Special Elite', cursive;
    font-size: 1.25rem;
    margin-bottom: 0.25rem;
  }

  .tw-meta {
    font-size: 0.85rem;
    color: #666;
    margin-bottom: 0.5rem;
  }

  .tw-condition {
    font-size: 0.85rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
  }

  .tw-description {
    font-size: 0.9rem;
    color: #555;
    margin-bottom: 1rem;
  }

  .tw-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .tw-price {
    font-size: 1.5rem;
    font-weight: 700;
  }

  .add-btn {
    background: #333;
    color: #f4f1ea;
    border: none;
    padding: 0.75rem 1.25rem;
    font-family: 'Courier Prime', monospace;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s;
  }

  .add-btn:hover:not(:disabled) {
    background: #c41e3a;
  }

  .add-btn:disabled {
    background: #888;
    cursor: not-allowed;
  }

  /* About */
  .about {
    background: #333;
    color: #f4f1ea;
    padding: 4rem 5%;
    text-align: center;
  }

  .about h2 {
    font-family: 'Special Elite', cursive;
    font-size: 2rem;
    margin-bottom: 2rem;
  }

  .reasons {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    max-width: 1000px;
    margin: 0 auto;
  }

  .reason span {
    font-size: 2.5rem;
    display: block;
    margin-bottom: 0.5rem;
  }

  .reason h3 {
    font-family: 'Special Elite', cursive;
    margin-bottom: 0.25rem;
  }

  .reason p {
    font-size: 0.9rem;
    opacity: 0.85;
  }

  /* Footer */
  footer {
    background: #222;
    color: #888;
    padding: 2rem;
    text-align: center;
  }

  /* Cart */
  .cart-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    z-index: 150;
  }

  .cart-sidebar {
    position: fixed;
    top: 0;
    right: 0;
    width: 350px;
    max-width: 100%;
    height: 100vh;
    background: #f4f1ea;
    z-index: 200;
    display: flex;
    flex-direction: column;
    border-left: 3px solid #333;
  }

  .cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
    background: #333;
    color: #f4f1ea;
  }

  .cart-header h3 {
    font-family: 'Special Elite', cursive;
  }

  .cart-header button {
    background: none;
    border: none;
    color: #f4f1ea;
    font-size: 2rem;
    cursor: pointer;
  }

  .cart-items {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
  }

  .empty-cart {
    text-align: center;
    color: #888;
    padding: 2rem;
    font-style: italic;
  }

  .cart-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background: white;
    border: 2px solid #333;
    margin-bottom: 0.5rem;
  }

  .cart-item-info {
    flex: 1;
  }

  .cart-item-name {
    display: block;
    font-weight: 700;
    font-size: 0.9rem;
  }

  .cart-item-price {
    font-weight: 700;
    color: #c41e3a;
  }

  .remove-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #888;
  }

  .cart-footer {
    padding: 1rem 1.5rem;
    border-top: 2px solid #333;
  }

  .cart-total {
    display: flex;
    justify-content: space-between;
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 1rem;
  }

  .checkout-btn {
    width: 100%;
    background: #c41e3a;
    border: none;
    color: white;
    padding: 1rem;
    font-family: 'Courier Prime', monospace;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.3s;
  }

  .checkout-btn:hover {
    background: #a01830;
  }
</style>

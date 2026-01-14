<script setup>
import { ref, computed } from 'vue'

const towers = ref([
  { id: 1, name: "Devils Peak Lookout", park: "Yellowstone", state: "Wyoming", elevation: 9800, year: 1922, status: "Active", rentable: true, price: 75, image: "🏔️" },
  { id: 2, name: "Tolmie Peak", park: "Mt. Rainier", state: "Washington", elevation: 5920, year: 1933, status: "Active", rentable: true, price: 60, image: "🗻" },
  { id: 3, name: "Harney Peak", park: "Black Hills", state: "South Dakota", elevation: 7242, year: 1938, status: "Historic", rentable: false, price: 0, image: "🪨" },
  { id: 4, name: "Frazier Point", park: "Shasta-Trinity", state: "California", elevation: 6500, year: 1935, status: "Active", rentable: true, price: 85, image: "🌲" },
  { id: 5, name: "Granite Mountain", park: "Okanogan", state: "Washington", elevation: 5832, year: 1924, status: "Active", rentable: true, price: 65, image: "⛰️" },
  { id: 6, name: "Clear Creek", park: "Stanislaus", state: "California", elevation: 5700, year: 1934, status: "Active", rentable: true, price: 70, image: "🏕️" },
  { id: 7, name: "Buck Rock", park: "Sequoia", state: "California", elevation: 8500, year: 1923, status: "Historic", rentable: false, price: 0, image: "🌄" },
  { id: 8, name: "Garnet Mountain", park: "Gallatin", state: "Montana", elevation: 7900, year: 1941, status: "Active", rentable: true, price: 55, image: "💎" },
  { id: 9, name: "Summit Prairie", park: "Willamette", state: "Oregon", elevation: 5200, year: 1932, status: "Active", rentable: true, price: 50, image: "🌿" },
  { id: 10, name: "Huckleberry Mountain", park: "Flathead", state: "Montana", elevation: 6593, year: 1928, status: "Active", rentable: true, price: 80, image: "🫐" },
])

const filters = ref({
  state: 'All',
  rentableOnly: false,
  searchQuery: ''
})

const states = ['All', 'California', 'Montana', 'Oregon', 'South Dakota', 'Washington', 'Wyoming']

const filteredTowers = computed(() => {
  return towers.value.filter(tower => {
    if (filters.value.state !== 'All' && tower.state !== filters.value.state) return false
    if (filters.value.rentableOnly && !tower.rentable) return false
    if (filters.value.searchQuery && !tower.name.toLowerCase().includes(filters.value.searchQuery.toLowerCase())) return false
    return true
  })
})

const selectedTower = ref(null)

function selectTower(tower) {
  selectedTower.value = tower
}

function closeTower() {
  selectedTower.value = null
}
</script>

<template>
  <div class="app">
    <nav class="navbar">
      <div class="brand">
        <span class="brand-icon">🗼</span>
        <span class="brand-text">TOWER WATCH</span>
      </div>
      <div class="nav-links">
        <a href="#towers">Explore</a>
        <a href="#about">About</a>
        <a href="#book">Book Stay</a>
      </div>
    </nav>

    <header class="hero">
      <div class="hero-content">
        <h1>ABOVE THE TREELINE</h1>
        <p>Discover historic fire lookout towers across America's most beautiful national forests. Book a night under the stars.</p>
        <a href="#towers" class="cta-btn">Find Your Tower</a>
      </div>
      <div class="hero-art">
        <div class="tower-silhouette">
          <div class="tower-cabin">🏠</div>
          <div class="tower-legs"></div>
        </div>
        <div class="trees">🌲🌲🌲</div>
      </div>
    </header>

    <section id="towers" class="towers-section">
      <h2>LOOKOUT TOWERS</h2>

      <div class="filters">
        <input
          v-model="filters.searchQuery"
          type="text"
          placeholder="Search towers..."
          class="search-input"
        />
        <select v-model="filters.state" class="state-select">
          <option v-for="state in states" :key="state" :value="state">
            {{ state }}
          </option>
        </select>
        <label class="rentable-toggle">
          <input type="checkbox" v-model="filters.rentableOnly" />
          <span>Rentable Only</span>
        </label>
      </div>

      <div class="towers-grid">
        <div
          v-for="tower in filteredTowers"
          :key="tower.id"
          class="tower-card"
          @click="selectTower(tower)"
        >
          <div class="tower-image">{{ tower.image }}</div>
          <span :class="['status-badge', tower.status.toLowerCase()]">
            {{ tower.status }}
          </span>
          <h3>{{ tower.name }}</h3>
          <p class="tower-location">{{ tower.park }} • {{ tower.state }}</p>
          <div class="tower-stats">
            <span>📍 {{ tower.elevation.toLocaleString() }} ft</span>
            <span>📅 Est. {{ tower.year }}</span>
          </div>
          <div v-if="tower.rentable" class="tower-price">
            ${{ tower.price }}<span>/night</span>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="about-section">
      <div class="about-content">
        <h2>A LIVING HISTORY</h2>
        <p>From the 1920s through the 1970s, over 8,000 fire lookout towers dotted America's wilderness. Staffed by lone rangers who spent months watching for smoke, these towers were the first line of defense against wildfires.</p>
        <p>Today, fewer than 2,000 remain. Many have been restored and are available for overnight stays, offering visitors a chance to experience solitude, stargazing, and sunrise views that few will ever see.</p>
        <div class="stats-row">
          <div class="stat">
            <span class="stat-num">2,000+</span>
            <span class="stat-label">Towers Remaining</span>
          </div>
          <div class="stat">
            <span class="stat-num">500+</span>
            <span class="stat-label">Available to Rent</span>
          </div>
          <div class="stat">
            <span class="stat-num">100</span>
            <span class="stat-label">Years of History</span>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <p>🌲 Tower Watch | Preserving America's Fire Lookout Heritage 🌲</p>
    </footer>

    <!-- Modal -->
    <div v-if="selectedTower" class="modal-overlay" @click="closeTower">
      <div class="modal" @click.stop>
        <button class="modal-close" @click="closeTower">×</button>
        <div class="modal-image">{{ selectedTower.image }}</div>
        <h2>{{ selectedTower.name }}</h2>
        <p class="modal-location">{{ selectedTower.park }} National Forest, {{ selectedTower.state }}</p>
        <div class="modal-details">
          <div class="detail"><strong>Elevation:</strong> {{ selectedTower.elevation.toLocaleString() }} ft</div>
          <div class="detail"><strong>Built:</strong> {{ selectedTower.year }}</div>
          <div class="detail"><strong>Status:</strong> {{ selectedTower.status }}</div>
        </div>
        <p class="modal-description">
          Experience the solitude of this historic fire lookout tower. Wake up above the clouds, watch the sunset paint the mountains, and fall asleep counting stars. No WiFi, no distractions—just you and the wilderness.
        </p>
        <div v-if="selectedTower.rentable" class="modal-booking">
          <span class="modal-price">${{ selectedTower.price }}<small>/night</small></span>
          <button class="book-btn">Book This Tower</button>
        </div>
        <p v-else class="not-rentable">This tower is a historic site and not available for overnight stays.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
}

/* Navbar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background: var(--forest);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.brand-icon {
  font-size: 1.5rem;
}

.brand-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.75rem;
  color: var(--cream);
  letter-spacing: 3px;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: var(--cream);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: var(--sunset);
}

/* Hero */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8rem 5% 4rem;
  background: linear-gradient(180deg, var(--forest) 0%, var(--forest-light) 100%);
}

.hero-content {
  max-width: 550px;
}

.hero-content h1 {
  font-size: 4.5rem;
  color: var(--cream);
  margin-bottom: 1rem;
  line-height: 1;
}

.hero-content p {
  font-size: 1.2rem;
  color: rgba(255,255,255,0.85);
  margin-bottom: 2rem;
}

.cta-btn {
  display: inline-block;
  background: var(--sunset);
  color: white;
  padding: 1rem 2rem;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.cta-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255, 107, 53, 0.4);
}

.hero-art {
  text-align: center;
}

.tower-silhouette {
  font-size: 5rem;
}

.trees {
  font-size: 3rem;
  margin-top: -1rem;
}

/* Towers Section */
.towers-section {
  padding: 5rem 5%;
  background: var(--cream);
}

.towers-section h2 {
  font-size: 3rem;
  text-align: center;
  color: var(--forest);
  margin-bottom: 2rem;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
}

.search-input {
  padding: 0.75rem 1.25rem;
  border: 2px solid var(--forest);
  border-radius: 5px;
  font-size: 1rem;
  width: 250px;
}

.state-select {
  padding: 0.75rem 1.25rem;
  border: 2px solid var(--forest);
  border-radius: 5px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
}

.rentable-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-weight: 600;
  color: var(--forest);
}

.towers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.tower-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.tower-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.tower-image {
  font-size: 3.5rem;
  text-align: center;
  padding: 1.5rem;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 10px;
  margin-bottom: 1rem;
}

.status-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-badge.active {
  background: #4CAF50;
  color: white;
}

.status-badge.historic {
  background: var(--rock);
  color: white;
}

.tower-card h3 {
  font-size: 1.25rem;
  color: var(--forest);
  margin-bottom: 0.25rem;
}

.tower-location {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
}

.tower-stats {
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
  color: #888;
  margin-bottom: 0.75rem;
}

.tower-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--sunset);
}

.tower-price span {
  font-size: 0.9rem;
  font-weight: 400;
  color: #888;
}

/* About Section */
.about-section {
  padding: 5rem 5%;
  background: var(--forest);
  color: var(--cream);
}

.about-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.about-content h2 {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.about-content p {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  line-height: 1.8;
}

.stats-row {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 3rem;
}

.stat {
  text-align: center;
}

.stat-num {
  display: block;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 3rem;
  color: var(--sunset);
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Footer */
.footer {
  background: var(--wood);
  padding: 2rem;
  text-align: center;
  color: var(--cream);
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
}

.modal-image {
  font-size: 5rem;
  text-align: center;
  margin-bottom: 1rem;
}

.modal h2 {
  font-size: 2rem;
  color: var(--forest);
  text-align: center;
}

.modal-location {
  text-align: center;
  color: #666;
  margin-bottom: 1.5rem;
}

.modal-details {
  display: flex;
  justify-content: space-around;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 10px;
}

.detail {
  text-align: center;
  font-size: 0.9rem;
}

.modal-description {
  color: #555;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.modal-booking {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-price {
  font-size: 2rem;
  font-weight: 700;
  color: var(--sunset);
}

.modal-price small {
  font-size: 1rem;
  color: #888;
}

.book-btn {
  background: var(--forest);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.book-btn:hover {
  background: var(--forest-light);
}

.not-rentable {
  text-align: center;
  color: var(--rock);
  font-style: italic;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 3rem;
  }

  .hero-art {
    display: none;
  }

  .nav-links {
    display: none;
  }

  .stats-row {
    flex-direction: column;
    gap: 1.5rem;
  }
}
</style>

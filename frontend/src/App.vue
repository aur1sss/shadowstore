<template>
  <div class="app-container">
    <header class="shadow-store-header">
      <div class="container-fluid">
        <div class="row align-items-center py-4">
          <div class="col-md-6">
            <h1 class="store-title">[shadow@store ~]$ </h1>
            <p class="store-description">
              A decentralized anonymous marketplace for the purchase of various equipment and devices. We specialize in selling vulnerability testing devices. We test each hardware to support Unix-like systems (mainly kali linux and kali nethunter) and various other technologies.
            </p>
            <div class="info-badges">
              <span class="badge bg-danger">Connected to Tor Node #7F2C1A</span>
              <span class="badge bg-success ms-2">✓ Your IP Not Disclosed</span>
            </div>
            <p class="store-info mt-3 small">
              💰 Pay with Cryptocurrency Only | 🌐 Complete anonymity | 📦 Delivery to any country
            </p>
          </div>

          <div class="col-md-6 text-end">
            <nav class="navbar-nav">
              <router-link to="/" class="nav-link">Catalog</router-link>
              <router-link to="/add-product" class="nav-link">Create an ad</router-link>
              <router-link to="/orders" class="nav-link">
                <button class="btn btn-outline-danger">
                  📋 Active orders
                </button>
              </router-link>
            </nav>
          </div>
        </div>
      </div>
    </header>

    <main class="container-fluid py-5">
      <router-view></router-view>
    </main>

    <footer class="shadow-store-footer">
      <p class="text-center">
        © 2026 ShadowStore. Your rights are protected here more than anywhere else.
      </p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style scoped>
.app-container {
  background: linear-gradient(135deg, #000000 0%, #000000 100%);
  color: #e0e0e0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.shadow-store-header {
  background: linear-gradient(90deg, #000000 0%, #000000 100%);
  border-bottom: 3px solid #ffffff;
  box-shadow: 0 0 20px rgba(233, 69, 96, 0.3);
}

.store-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: #ffffff;
  text-shadow: 0 0 10px rgba(217, 239, 239, 0.5);
  margin: 0;
}

.store-description {
  color: #a8a8a8;
  font-size: 0.95rem;
  margin-top: 5px;
}

.info-badges {
  margin-top: 10px;
}

.store-info {
  color: #b0b0b0;
}

.navbar-nav {
  display: flex;
  gap: 20px;
  align-items: center;
}

.nav-link {
  color: #e0e0e0;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #e94560;
}

.shadow-store-footer {
  background: #0f0f0f;
  border-top: 1px solid #333;
  padding: 20px;
  margin-top: auto;
  color: #666;
  font-size: 0.9rem;
}

body {
  margin: 0;
  padding: 0;
}
</style>

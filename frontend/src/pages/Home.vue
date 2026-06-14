<template>
  <div>
    <h2 class="mb-4">📦 Catalog</h2>

    <div class="filter-section mb-4">
      <button 
        @click="filterCategory = null"
        :class="['btn', filterCategory === null ? 'btn-danger' : 'btn-outline-danger']"
      >
        All products
      </button>
      <button 
        @click="filterCategory = 'laptop'"
        :class="['btn ms-2', filterCategory === 'laptop' ? 'btn-danger' : 'btn-outline-danger']"
      >
        Laptops
      </button>
      <button 
        @click="filterCategory = 'phone'"
        :class="['btn ms-2', filterCategory === 'phone' ? 'btn-danger' : 'btn-outline-danger']"
      >
        Phones
      </button>
      <button 
        @click="filterCategory = 'router'"
        :class="['btn ms-2', filterCategory === 'router' ? 'btn-danger' : 'btn-outline-danger']"
      >
        Routers
      </button>
    </div>

    <div class="row">
      <div 
        v-for="product in filteredProducts" 
        :key="product.id"
        class="col-md-4 col-lg-3 mb-4"
      >
        <div class="product-card">
          <img :src="product.image_url" :alt="product.name" class="product-image">
          
          <div class="product-info">
            <h5 class="product-name">{{ product.name }}</h5>
            
            <div class="product-specs">
              <p v-if="product.category === 'laptop' && product.kali_linux" class="spec">
                ✓ Kali Linux support
              </p>
              <p v-if="product.category === 'phone' && product.kali_nethunter" class="spec">
                ✓ Kali NetHunter support
              </p>
              <p v-if="product.category === 'phone' && product.bootloader_unlocked" class="spec">
                ✓ Bootloader unlocked
              </p>
              <p v-if="product.category === 'router' && product.openwrt_support" class="spec">
                ✓ OpenWrt support
              </p>

              <p v-if="product.category === 'laptop' && !product.kali_linux" class="un_spec">
                ✗ Kali Linux not supported
              </p>
              <p v-if="product.category === 'phone' && !product.kali_nethunter" class="un_spec">
                ✗ Kali NetHunter not supported
              </p>
              <p v-if="product.category === 'phone' && !product.bootloader_unlocked" class="un_spec">
                ✗ Bootloader locked
              </p>
              <p v-if="product.category === 'router' && !product.openwrt_support" class="un_spec">
                ✗ OpenWrt not supported
              </p>
            </div>

            <p class="product-price">${{ product.price }}</p>
            
            <router-link :to="`/product/${product.id}`">
              <button class="btn btn-danger w-100">
                Read more →
              </button>
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <p v-if="filteredProducts.length === 0" class="text-center text-muted mt-5">
      No products found in this category
    </p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Home',
  data() {
    return {
      products: [],
      filterCategory: null
    };
  },
  computed: {
    filteredProducts() {
      if (!this.filterCategory) {
        return this.products;
      }
      return this.products.filter(p => p.category === this.filterCategory);
    }
  },
  mounted() {
    this.loadProducts();
  },
  methods: {
    async loadProducts() {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        this.products = response.data;
      } catch (error) {
        console.error('Error loading products:', error);
      }
    }
  }
};
</script>

<style scoped>
.filter-section {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.product-card {
  background: linear-gradient(135deg, #181818 0%, #181818 100%);
  border: 1px solid #e94560;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 10px rgba(233, 69, 96, 0.4);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 15px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  color: #e0e0e0;
  margin-bottom: 10px;
  font-weight: bold;
}

.product-specs {
  margin-bottom: 10px;
  flex-grow: 1;
}

.spec {
  color: #a0d995;
  font-size: 0.85rem;
  margin: 3px 0;
}

.un_spec {
  color: #d99595;
  font-size: 0.85rem;
  margin: 3px 0;
}

.product-price {
  color: #e94560;
  font-size: 1.3rem;
  font-weight: bold;
  margin: 10px 0;
}

.btn-danger {
  background-color: #e94560;
  border-color: #e94560;
}

.btn-danger:hover {
  background-color: #d63447;
  border-color: #d63447;
}
</style>

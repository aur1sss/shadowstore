<template>
  <div v-if="product" class="product-detail">
    <router-link to="/" class="btn btn-outline-secondary mb-4">← Back to catalog</router-link>

    <div class="row">
      <div class="col-md-5">
        <img :src="product.image_url" :alt="product.name" class="detail-image">
      </div>

      <div class="col-md-7">
        <h1 class="product-title">{{ product.name }}</h1>
        
        <div class="price-section">
          <p class="detail-price">${{ product.price }}</p>
        </div>

        <div class="description-section">
          <h5>Details (automatically translated):</h5>
          <p>{{ product.description }}</p>
        </div>

        <div class="specs-section">
          <h5>Features:</h5>
          <ul class="specs-list">
            <li v-if="product.category === 'laptop'">
              <span v-if="product.kali_linux" class="badge bg-success">✓ Kali Linux supported </span>
              <span v-else class="badge bg-secondary">✗ Kali Linux not supported</span>
            </li>
            <li v-if="product.category === 'phone'">
              <span v-if="product.kali_nethunter" class="badge bg-success">✓ Kali NetHunter supported</span>
              <span v-else class="badge bg-secondary">✗ Kali NetHunter not supported</span>
            </li>
            <li v-if="product.category === 'phone'">
              <span v-if="product.bootloader_unlocked" class="badge bg-danger">🔓 Bootloader blocked</span>
              <span v-else class="badge bg-secondary">🔒 Bootloader blocked</span>
            </li>
            <li v-if="product.category === 'router'">
              <span v-if="product.openwrt_support" class="badge bg-success">✓ OpenWrt supported</span>
              <span v-else class="badge bg-secondary">✗ OpenWrt not supported</span>
            </li>
            <li>
              <span class="badge badge bg-secondary">Condition: {{ product.condition }}</span>
            </li>
            <li>
              <span class="badge badge bg-secondary">Previous owner: {{ product.previous_owner }}</span>
            </li>
          </ul>
        </div>

        <div class="date-section">
          <p class="text small">
            Added: {{ formatDate(product.created_at) }}
          </p>
        </div>

        <router-link :to="`/checkout/${product.id}`">
          <button class="btn btn-danger btn-lg w-100 mt-4">
            Proceed to payment
          </button>
        </router-link>
      </div>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p class="text">Product loading...</p>
  </div>
</template>

<script>
import axios from 'axios';
import dayjs from 'dayjs';

export default {
  name: 'ProductDetail',
  data() {
    return {
      product: null
    };
  },
  mounted() {
    const productId = this.$route.params.id;
    this.loadProduct(productId);
  },
  methods: {
    async loadProduct(id) {
      try {
        const response = await axios.get(`http://localhost:5000/api/products/${id}`);
        this.product = response.data;
      } catch (error) {
        console.error('Product loading error:', error);
        this.product = null;
      }
    },
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY HH:mm');
    }
  }
};
</script>

<style scoped>
.product-detail {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 30px;
  border-radius: 10px;
  border: 1px solid #e94560;
}

.detail-image {
  width: 100%;
  border-radius: 8px;
  border: 2px solid #e94560;
  box-shadow: 0 0 15px rgba(233, 69, 96, 0.3);
}

.product-title {
  color: #e0e0e0;
  margin-bottom: 20px;
  font-size: 2rem;
  font-weight: bold;
}

.price-section {
  margin-bottom: 30px;
}

.detail-price {
  color: #e94560;
  font-size: 2.5rem;
  font-weight: bold;
  margin: 0;
}

.description-section {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid #333;
}

.description-section h5 {
  color: #e94560;
  margin-bottom: 10px;
}

.description-section p {
  color: #a8a8a8;
  line-height: 1.6;
}

.specs-section h5 {
  color: #e94560;
  margin-bottom: 15px;
}

.specs-list {
  list-style: none;
  padding: 0;
}

.specs-list li {
  margin-bottom: 10px;
}

.badge {
  padding: 8px 12px;
  font-size: 0.9rem;
}

.date-section {
  margin-top: 20px;
}

.btn-lg {
  padding: 15px 20px;
  font-size: 1.1rem;
}
</style>

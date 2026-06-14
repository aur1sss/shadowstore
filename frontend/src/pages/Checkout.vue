<template>
  <div v-if="product" class="checkout-page">
    <router-link to="/" class="btn btn-outline-secondary mb-4">← Return to catalog</router-link>

    <div class="checkout-container">
      <h2 class="mb-5">💰 Payment</h2>

      <div class="row">
        <div class="col-md-6">
          <div class="order-summary">
            <h5>Товар:</h5>
            <p class="order-name">{{ product.name }}</p>
            <p class="order-price">${{ product.price }}</p>
            
            <hr>

            <h5 class="mt-4">Shipping Information:</h5>
            <p class="text">
              After payment, you will receive the coordinates for receiving the goods in a protected form.
            </p>
          </div>
        </div>

        <div class="col-md-6">
          <div class="payment-form">
            <h5>Payment with cryptocurrency</h5>
            
            <form @submit.prevent="submitOrder">
              <div class="form-group mb-3">
                <label for="wallet" class="form-label">Bitcoin/Ethereum wallet:</label>
                <input 
                  v-model="walletAddress"
                  type="text" 
                  class="form-control" 
                  id="wallet"
                  placeholder="1A1z7agoat2wzvAYTWTBrF8Rpf7Qxgp6xvL..."
                  required
                  @change="validateWallet"
                >
                <small class="text">Wallet address to receive payment</small>
              </div>

              <div class="alert alert-danger mt-3">
                <strong>⚠️ Important:</strong> send exactly ${{ product.price }} dollars to the address that will be displayed after confirmation.
              </div>

              <button 
                type="submit" 
                class="btn btn-danger w-100 btn-lg"
                :disabled="!walletAddress || isLoading"
              >
                <span v-if="!isLoading">💳 Pay ${{ product.price }}</span>
                <span v-else>⏳ Processing...</span>
              </button>
            </form>

            <p class="text text-center mt-3 small">
              Your transaction will be anonymous and encrypted. We are not DNS, Eldorado and so on
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p class="text">Loading Product...</p>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Checkout',
  data() {
    return {
      product: null,
      walletAddress: '',
      isLoading: false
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
      }
    },
    validateWallet(event) {
      const wallet = event.target.value;
      if (wallet.length < 20) {
        console.warn('Wallet address is too short');
      }
    },
    async submitOrder() {
      this.isLoading = true;

      try {
        const orderData = {
          product_id: this.product.id,
          product_name: this.product.name,
          price: this.product.price,
          wallet_address: this.walletAddress
        };

        const response = await axios.post('http://localhost:5000/api/orders', orderData);

        this.$router.push('/orders');

        alert('Order created! Check the Active Orders page');
      } catch (error) {
        console.error('Error when creating an order:', error);
        alert('❌ An error occurred when creating an order. Try again later.');
      } finally {
        this.isLoading = false;
      }
    }
  }
};
</script>

<style scoped>
.checkout-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 30px;
  border-radius: 10px;
  border: 1px solid #e94560;
}

.checkout-container {
  margin-top: 20px;
}

.order-summary {
  background: rgba(25, 25, 50, 0.6);
  padding: 20px;
  border-radius: 8px;
  border-left: 3px solid #e94560;
}

.order-name {
  color: #e0e0e0;
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.order-price {
  color: #e94560;
  font-size: 1.8rem;
  font-weight: bold;
}

.payment-form {
  background: rgba(25, 25, 50, 0.6);
  padding: 25px;
  border-radius: 8px;
  border: 1px solid #333;
}

.payment-form h5 {
  color: #e94560;
  margin-bottom: 20px;
}

.form-label {
  color: #e0e0e0;
  font-weight: 500;
}

.form-control {
  background: #0f0f0f;
  border: 1px solid #333;
  color: #e0e0e0;
  padding: 10px 15px;
}

.form-control:focus {
  background: #0f0f0f;
  border-color: #e94560;
  color: #e0e0e0;
  box-shadow: 0 0 10px rgba(233, 69, 96, 0.3);
}

.alert {
  background: rgba(233, 69, 96, 0.1);
  border-color: #e94560;
  color: #e0e0e0;
}

.btn-danger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

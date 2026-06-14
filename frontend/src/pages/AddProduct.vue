<template>
  <div class="add-product-container">
    <h1>Add a product</h1>
    
    <form @submit.prevent="handleSubmit" class="product-form">
      <div class="form-group">
        <label for="category">Category *</label>
        <select 
          id="category"
          v-model="form.category" 
          required
          @change="resetCategoryFields"
        >
          <option value="">Choose category</option>
          <option value="laptop">Laptop</option>
          <option value="phone">Phone</option>
          <option value="router">Router</option>
        </select>
      </div>

      <div class="form-group">
        <label for="name">Product name *</label>
        <input 
          id="name"
          v-model="form.name" 
          type="text" 
          required
          placeholder="enter product name"
        />
      </div>

      <div class="form-group">
        <label for="price">Price ($) *</label>
        <input 
          id="price"
          v-model.number="form.price" 
          type="number" 
          step="0.01"
          min="0"
          required
          placeholder="0.00"
        />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea 
          id="description"
          v-model="form.description" 
          rows="4"
          placeholder="Description"
        ></textarea>
      </div>

      <div class="form-group">
        <label for="image_url">Image URL</label>
        <input 
          id="image_url"
          v-model="form.image_url" 
          type="url"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div class="form-group">
        <label for="condition">Condition:</label>
        <select id="condition" v-model="form.condition">
          <option value="new">New</option>
          <option value="Great">Great</option>
          <option value="Medium">Medium</option>
        </select>
      </div>

      <div class="form-group">
        <label for="previous_owner">Previous owner</label>
        <input 
          id="previous_owner"
          v-model="form.previous_owner" 
          type="text"
          placeholder="Name/company"
        />
      </div>

      <template v-if="form.category === 'laptop'">
        <div class="category-section">
          <h3>Laptop Specifications</h3>
          <div class="form-group checkbox">
            <input 
              id="kali_linux"
              v-model="form.kali_linux" 
              type="checkbox"
            />
            <label for="kali_linux">Kali Linux support</label>
          </div>
        </div>
      </template>

      <template v-if="form.category === 'phone'">
        <div class="category-section">
          <h3>Phone Specifications</h3>
          <div class="form-group checkbox">
            <input 
              id="kali_nethunter"
              v-model="form.kali_nethunter" 
              type="checkbox"
            />
            <label for="kali_nethunter">Kali NetHunter support</label>
          </div>
          <div class="form-group checkbox">
            <input 
              id="bootloader_unlocked"
              v-model="form.bootloader_unlocked" 
              type="checkbox"
            />
            <label for="bootloader_unlocked">Bootloader unlocked</label>
          </div>
        </div>
      </template>

      <template v-if="form.category === 'router'">
        <div class="category-section">
          <h3>Router Specifications</h3>
          <div class="form-group checkbox">
            <input 
              id="openwrt_support"
              v-model="form.openwrt_support" 
              type="checkbox"
            />
            <label for="openwrt_support">OpenWrt support</label>
          </div>
        </div>
      </template>

      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      <div v-if="success" class="success-message">
        Item successfully added!
      </div>

      <button 
        type="submit" 
        :disabled="loading || !form.category"
        class="submit-btn"
      >
        {{ loading ? 'Adding...' : 'Add a product' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  category: '',
  name: '',
  price: null,
  description: '',
  image_url: '',
  condition: '',
  previous_owner: '',
  kali_linux: false,
  kali_nethunter: false,
  bootloader_unlocked: false,
  openwrt_support: false
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

const resetCategoryFields = () => {
  form.kali_linux = false
  form.kali_nethunter = false
  form.bootloader_unlocked = false
  form.openwrt_support = false
}

const handleSubmit = async () => {
  error.value = ''
  success.value = false
  loading.value = true

  try {
    const response = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Error when adding a product')
    }

    const result = await response.json()
    success.value = true
    
    form.category = ''
    form.name = ''
    form.price = null
    form.description = ''
    form.image_url = ''
    form.condition = ''
    form.previous_owner = ''
    resetCategoryFields()

    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-product-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.product-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.checkbox {
  flex-direction: row;
  align-items: center;
  gap: 0.75rem;
}

.form-group.checkbox input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

label {
  font-weight: 500;
  color: #333;
  font-size: 0.95rem;
}

input[type="text"],
input[type="number"],
input[type="url"],
select,
textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.3s;
}

input[type="text"]:focus,
input[type="number"]:focus,
input[type="url"]:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #4CAF50;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
}

textarea {
  resize: vertical;
}

.category-section {
  padding: 1rem;
  background-color: #f5f5f5;
  border-radius: 4px;
  border-left: 4px solid #4CAF50;
}

.category-section h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  color: #333;
}

.error-message {
  padding: 1rem;
  background-color: #ffebee;
  color: #c62828;
  border-radius: 4px;
  border-left: 4px solid #c62828;
}

.success-message {
  padding: 1rem;
  background-color: #e8f5e9;
  color: #2e7d32;
  border-radius: 4px;
  border-left: 4px solid #2e7d32;
}

.submit-btn {
  padding: 0.75rem 1.5rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover:not(:disabled) {
  background-color: #45a049;
}

.submit-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>

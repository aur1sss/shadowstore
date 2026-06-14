<template>
  <div class="orders-page">
    <router-link to="/" class="btn btn-outline-secondary mb-4">← Back to catalog</router-link>

    <h2 class="mb-5">📋 Your Active Orders</h2>

    <div v-if="orders.length > 0" class="orders-table-container">
      <table class="table table-dark table-hover">
        <thead>
          <tr>
            <th>№ Order</th>
            <th>Order</th>
            <th>Price</th>
            <th>Status</th>
            <th>Order Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id" class="order-row">
            <td class="order-id">#{{ order.id }}</td>
            <td class="order-name">{{ order.product_name }}</td>
            <td class="order-price">${{ order.price }}</td>
            <td>
              <span :class="getStatusClass(order.status)">
                {{ getStatusText(order.status) }}
              </span>
            </td>
            <td class="order-date">{{ formatDate(order.order_date) }}</td>
            <td>
              <div class="action-buttons">
                <select 
                  @change="updateOrderStatus(order.id, $event)"
                  class="form-select form-select-sm"
                  v-model="order.status"
                >
                  <option value="pending">⏳ Waiting for payment</option>
                  <option value="confirmed">✓ Accepted</option>
                  <option value="shipped">📦 Sent</option>
                  <option value="delivered">✅ Delivered</option>
                </select>

                <button 
                  @click="deleteOrder(order.id)"
                  class="btn btn-sm btn-outline-danger ms-2"
                >
                  🗑️ Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="empty-orders">
      <p class="text text-center">
        You don't have any orders yet. <router-link to="/">Return to the catalog</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import dayjs from 'dayjs';

export default {
  name: 'Orders',
  data() {
    return {
      orders: []
    };
  },
  mounted() {
    this.loadOrders();

    setInterval(() => {
      this.loadOrders();
    }, 5000);
  },
  methods: {
    async loadOrders() {
      try {
        const response = await axios.get('http://localhost:5000/api/orders');
        this.orders = response.data;
      } catch (error) {
        console.error('Order loading error:', error);
      }
    },
    async updateOrderStatus(orderId, event) {
      try {
        const newStatus = event.target.value;

        await axios.put(`http://localhost:5000/api/orders/${orderId}`, {
          status: newStatus
        });

        console.log(`Order ${orderId} updated to status: ${newStatus}`);
        this.loadOrders();
      } catch (error) {
        console.error('Error when updating status:', error);
        alert('❌ Error when updating status');
      }
    },
    async deleteOrder(orderId) {
      if (confirm('You are sure you want to delete this order?')) {
        try {
          await axios.delete(`http://localhost:5000/api/orders/${orderId}`);

          console.log(`Order ${orderId} deleted`);
          this.loadOrders();
          alert('Заказ удален');
        } catch (error) {
          console.error('Error when deleting an order:', error);
          alert('❌ Error when deleting an order');
        }
      }
    },
    formatDate(date) {
      return dayjs(date).format('DD.MM.YYYY HH:mm');
    },
    getStatusClass(status) {
      const classes = {
        'pending': 'badge bg-warning text-dark',
        'confirmed': 'badge bg-info',
        'shipped': 'badge bg-primary',
        'delivered': 'badge bg-success'
      };
      return classes[status] || 'badge bg-secondary';
    },
    getStatusText(status) {
      const texts = {
        'pending': '⏳ Waiting for payment',
        'confirmed': '✓ Confirmed',
        'shipped': '📦 Sent',
        'delivered': '✅ Delivered'
      };
      return texts[status] || 'Unknow';
    }
  }
};
</script>

<style scoped>
.orders-page {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 30px;
  border-radius: 10px;
  border: 1px solid #e94560;
}

.orders-table-container {
  overflow-x: auto;
}

.table {
  color: #e0e0e0;
  border-color: #333;
}

.table thead {
  border-bottom: 2px solid #e94560;
}

.table th {
  color: #e94560;
  font-weight: bold;
  border-color: #333;
}

.table td {
  vertical-align: middle;
  border-color: #333;
  padding: 15px;
}

.order-row {
  transition: background-color 0.2s;
}

.order-row:hover {
  background-color: rgba(233, 69, 96, 0.1);
}

.order-id {
  font-weight: bold;
  color: #e94560;
}

.order-name {
  color: #a8d5ff;
}

.order-price {
  color: #a0d995;
  font-weight: bold;
}

.order-date {
  color: #999;
  font-size: 0.9rem;
}

.action-buttons {
  display: flex;
  align-items: center;
  gap: 5px;
}

.form-select-sm {
  background-color: #0f0f0f;
  border: 1px solid #333;
  color: #e0e0e0;
  padding: 5px 8px;
  font-size: 0.85rem;
}

.form-select-sm:focus {
  border-color: #e94560;
  box-shadow: 0 0 10px rgba(233, 69, 96, 0.3);
}

.btn-outline-danger {
  color: #e94560;
  border-color: #e94560;
}

.btn-outline-danger:hover {
  background-color: #e94560;
  color: white;
}

.empty-orders {
  text-align: center;
  padding: 50px;
}

.empty-orders a {
  color: #e94560;
  text-decoration: none;
}

.empty-orders a:hover {
  text-decoration: underline;
}
</style>

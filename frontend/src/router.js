import { createRouter, createWebHistory } from 'vue-router';
import Home from './pages/Home.vue';
import ProductDetail from './pages/ProductDetail.vue';
import Checkout from './pages/Checkout.vue';
import Orders from './pages/Orders.vue';
import AddProduct from './pages/AddProduct.vue';


const routes = [
  { path: '/', component: Home, name: 'home' },
  { path: '/product/:id', component: ProductDetail, name: 'product-detail' },
  { path: '/checkout/:id', component: Checkout, name: 'checkout' },
  { path: '/orders', component: Orders, name: 'orders' },
  {
    path: '/add-product',
    name: 'AddProduct',
    component: AddProduct
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

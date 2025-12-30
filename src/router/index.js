import About from "@/pages/About.vue";
import Cart from "@/pages/Cart.vue";
import Contact from "@/pages/Contact.vue";
import Home from "@/pages/Home.vue";
import productDetails from "@/pages/productDetails.vue";
import Products from "@/pages/Products.vue";
import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  { path: "/", component: Home },
  { path: "/products", component: Products },
  { path: "/product/:id", component: productDetails },
  { path: "/about", component: About },
  { path: "/contact", component: Contact },
  { path: "/cart", component: Cart },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
export default router;

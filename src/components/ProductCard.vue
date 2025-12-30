<template>
  <div class="product-card">
    <div class="image-wrapper">
      <img :src="product.image" :alt="product.title" />
    </div>
    <h3>{{ product.title }}</h3>
    <p class="price">{{ formatPrice(product.price) }} تومان</p>
    <router-link :to="`/product/${product.id}`">مشاهده جزئیات</router-link>
    <button class="btn-add" @click="addToCart(product)">افزودن به سبد</button>
  </div>
</template>

<script setup>
import { useCartStore } from "@/stores/cart";
import { defineProps } from "vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});
//متد ساده برای قیمت
const formatPrice = (price) => {
  return price.toLocaleString("fa-IR");
};
//متد افزودن به سبد
const cartStore = useCartStore();

const addToCart = (product) => {
  cartStore.addToCart(product);
  alert("به سبد خرید اضافه شد.");
};
</script>

<style scoped>
.product-card {
  background: var(--primary-light);
  padding: 20px;
  border-radius: 16px;
  text-align: center;
  color: white;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
  cursor: pointer;
}
.product-card:hover {
  transform: translateY(-8px);
  background: var(--primary);
}
.image-wrapper {
  width: 180px;
  height: 180px;
  margin: 0 auto 15px;
}
.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 12px;
}
h3 {
  font-size: 20px;
  margin: 10px 0;
  color: var(--accent);
}
.price {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #ffd700;
}
.btn-add {
  width: 100%;
  padding: 10px;
  background: var(--accent);
  color: black;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  transition: 0.3s;
}
.btn-add:hover {
  background: #ffd557;
}
@media (max-width: 1000px) {
  .image-wrapper {
    width: 150px;
    height: 150px;
  }
}
@media (max-width: 600px) {
  .image-wrapper {
    width: 120px;
    height: 120px;
  }
}
</style>

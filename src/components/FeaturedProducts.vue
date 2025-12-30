<template>
  <section class="featured">
    <h2>محصولات ویژه</h2>
    <div class="product-grid">
      <div class="product-card" v-for="product in products" :key="product.id">
        <img :src="product.image" :alt="product.title" />
        <h3>{{ product.title }}</h3>
        <p class="price">{{ product.price.toLocaleString() }} تومان</p>
        <button class="btn">افزودن به سبد</button>
      </div>
    </div>
  </section>
</template>
<script setup>
const products = [
  {
    id: 1,
    title: "کفش اسپرت نایک",
    price: 580000,
    image: new URL("../assets/images/nike.jpg", import.meta.url).href,
  },
  {
    id: 2,
    title: "کفش اسپرت مردانه",
    price: 620000,
    image: new URL("../assets/images/1.jpg", import.meta.url).href,
  },
  {
    id: 3,
    title: "کفش راحتی مردانه",
    price: 990000,
    image: new URL("../assets/images/2.jpg", import.meta.url).href,
  },
  {
    id: 4,
    title: "کفش کودکانه",
    price: 380000,
    image: new URL("../assets/images/3.jpg", import.meta.url).href,
  },
];
</script>

<style scoped>
.featured {
  padding: 60px 80px;
  text-align: center;
}
.featured h2 {
  font-size: 28px;
  margin-bottom: 40px;
  color: var(--primary);
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}
.product-card {
  background: var(--primary-light);
  padding: 20px;
  border-radius: 16px;
  text-align: center;
  color: var(--text-dark);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
}
.product-card:hover {
  transform: translateY(-8px);
  background: var(--primary);
}
.product-card img {
  width: 180px;
  height: 180px;
  object-fit: cover;
  margin-bottom: 15px;
}
.price {
  font-size: 18px;
  margin: 10px 0;
  color: var(--accent);
  font-weight: bold;
}
.btn {
  width: 100%;
  padding: 10px;
  background: var(--accent);
  color: black;
  font-weight: bold;
  border: none;
  cursor: pointer;
  transition: 0.3s;
}
.btn:hover {
  background: #ffd557;
}
@media (max-width: 1000px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
</style>

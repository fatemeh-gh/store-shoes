<template>
  <section class="product-details" v-if="product">
    <!-- تصویر محصول-->
    <div class="image-box">
      <img :src="product.image" :alt="product.title" />
    </div>
    <!-- اطلاعات -->
    <div class="info-box">
      <h1>{{ product.title }}</h1>
      <p class="price">{{ product.price.toLocaleString("fa-IR") }} تومان</p>
      <p class="description">{{ product.description }}</p>
      <!-- انتخاب سایز -->
      <div class="size">
        <span>انتخاب سایز: </span>
        <button
          v-for="size in product.size"
          :key="size"
          :class="{ active: selectedSize === size }"
          @click="selectedSize = size"
        >
          {{ size }}
        </button>
      </div>
      <!-- دکمه افزودن به سبد خرید-->
      <button class="add-btn" :disabled="!selectedSize" @click="addToCart">
        افزودن به سبد خرید
      </button>
    </div>
  </section>
  <p v-else class="not-found">محصول مورد نظر یافت نشد!</p>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const selectedSize = ref(null);

/*دیتا تست */
const products = [
  {
    id: 1,
    title: "کفش اسپرت نایک",
    price: 580000,
    image: new URL("../assets/images/nike.jpg", import.meta.url).href,
    description: "کفش اسپرت نایک با طراحی مدرن, مناسب پیاده رویو استفاده روزمره",
    size: [40, 41, 42, 43, 44],
  },
  {
    id: 2,
    title: "کفش اسپرت ادیداس",
    price: 620000,
    image: new URL("../assets/images/adidas.jpg", import.meta.url).href,
    description: "کفش اسپرت آدیداس سبک و مقاوم, مناسب استایل اسپرت و فعالیت روزانه",
    size: [39, 40, 41, 42],
  },
];
const product = computed(() => products.find((p) => p.id === Number(route.params.id)));

const addToCart = () => {
  if (!selectedSize.value) return;
  alert(`${product.value.title} با سایز ${selectedSize.value} به سبد اضافه شد!`);
};
</script>

<style scoped>
.product-details {
  display: flex;
  gap: 60px;
  padding: 70px 80px;
  background: var(--bg-light);
}
.image-box img {
  width: 420px;
  border-radius: 20px;
  background: #fff;
  padding: 20px;
}
.info-box {
  max-width: 500px;
}
.info-box h1 {
  font-size: 32px;
  color: var(--primary);
  margin-bottom: 15px;
}
.price {
  font-size: 24px;
  font-weight: bold;
  color: var(--accent);
  margin-bottom: 20px;
}
.description {
  line-height: 1.9;
  margin-bottom: 30px;
  color: var(--text-dark);
}
.size {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}
.size span {
  font-weight: bold;
}
.size button {
  border: 1px solid var(--primary);
  background: transparent;
  padding: 6px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}
.size button.active,
.size button:hover {
  background: var(--primary);
  color: white;
}
.add-btn {
  background: var(--accent);
  border: none;
  padding: 14px 30px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  border-radius: 12px;
  transition: 0.3s;
}
.add-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.add-btn:hover:not(:disabled) {
  background: #ffd557;
}
.not-found {
  padding: 100px;
  text-align: center;
  font-size: 20px;
}
@media (max-width: 900px) {
  .product-details {
    flex-direction: column;
    padding: 40px 30px;
    text-align: center;
  }
  .image-box img {
    width: 280px;
  }
  .size {
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>

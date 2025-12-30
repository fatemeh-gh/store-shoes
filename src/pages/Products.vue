<template>
  <section class="products-page">
    <div class="page-header">
      <h1>کفش های اسپرت</h1>
      <p>جدیدترین مدل های کفش اسپرت مردانه, زنانه و بچه‌گانه</p>
    </div>
    <div class="filters">
      <!-- فیلتر سایز -->
      <select v-model="selectedSize">
        <option value="">همه سایز ها</option>
        <option v-for="size in sizes" :key="size" :value="size">سایز {{ size }}</option>
      </select>
      <!-- فیلتر قیمت -->
      <select v-model="priceRange">
        <option value="">همه قیمت ها</option>
        <option value="low">کمتر از 500 هزارتومان</option>
        <option value="mid">500 هزارتومان تا 800 هزارتومان</option>
        <option value="jigh">بیشتر از 800 هزارتومان</option>
      </select>
    </div>
    <p v-if="filterProducts.length" class="result-count">
      {{ filterProducts.length }} محصول یافت شد.
    </p>
    <p v-else class="result-count empty">محصولی با این فیلتر پیدا نشد.</p>
    <div class="product-grid">
      <ProductCard v-for="product in filterProducts" :key="product.id" :product="product" />
    </div>
  </section>
</template>

<script setup>
import ProductCard from "@/components/ProductCard.vue";
import { computed, ref } from "vue";

const selectedSize = ref("");
const priceRange = ref("");

const products = [
  {
    id: 1,
    title: "کفش اسپرت نایک",
    price: 580000,
    image: new URL("../assets/images/nike.jpg", import.meta.url).href,
    size: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 2,
    title: "کفش اسپرت ادیداس",
    price: 620000,
    image: new URL("../assets/images/adidas.jpg", import.meta.url).href,
    size: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 3,
    title: "کفش راحتی مردانه",
    price: 990000,
    image: new URL("../assets/images/men.jpg", import.meta.url).href,
    size: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 4,
    title: "کفش زنانه",
    price: 450000,
    image: new URL("../assets/images/women.jpg", import.meta.url).href,
    size: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 5,
    title: "کفش کودکان",
    price: 380000,
    image: new URL("../assets/images/kid.jpg", import.meta.url).href,
    size: [39, 40, 41, 42, 43, 44],
  },
];

const size = [39, 40, 41, 42, 43, 44];

const filterProducts = computed(() => {
  return products.filter((product) => {
    const sizeMatch = !selectedSize.value || product.size.includes(selectedSize.value);
    let priceMatch = true;
    if (priceRange.value === "low") {
      priceMatch = product.price < 500000;
    } else if (priceRange.value === "mid") {
      priceMatch = product.price >= 500000 && product.price <= 800000;
    } else if (priceRange.value === "high") {
      priceMatch = product.price > 800000;
    }
    return sizeMatch && priceMatch;
  });
});
</script>
<style scoped>
.products-page {
  padding: 60px 80px;
  text-align: center;
  background: var(--bg-light);
}
.page-header h1 {
  font-size: 36px;
  color: var(--primary);
  margin-bottom: 10px;
}
.page-header p {
  font-size: 18px;
  color: var(--text-dark);
}
.filters {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 40px;
}
.filters select {
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid var(--primary);
  font-size: 14px;
  cursor: pointer;
  background: #fff;
}
.result-count {
  text-align: center;
  margin-bottom: 25px;
  font-size: 15px;
  color: var(--primary);
  font-weight: 500;
}
.result-count.empty {
  color: #999;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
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
  .filters {
    flex-direction: column;
    align-items: center;
  }
}
</style>

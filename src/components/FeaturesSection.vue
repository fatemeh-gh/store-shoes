<template>
  <section class="features">
    <h2>چرا فروشگاه ما؟</h2>
    <div class="features-grid">
      <div class="features-card" v-for="feature in features" :key="feature.id">
        <img :src="feature.icon" :alt="feature.title" />
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const features = ref([
  {
    id: 1,
    title: "ارسال رایگان",
    description: "برای سفارش های بالای 500هزار تومان, ارسال رایگان انجام می‌شود.",
    icon: new URL("../assets/images/send.jpg", import.meta.url).href,
  },
  {
    id: 2,
    title: "بازگشت آسان",
    description: "اگر محصول مناسب نبود, به راحتی می‌توانید مرجوع کنید.",
    icon: new URL("../assets/images/return.png", import.meta.url).href,
  },
  {
    id: 3,
    title: "پشتیبانی 24/7",
    description: "تیم ما همیشه آماده پاسخگویی به سوالات شماست.",
    icon: new URL("../assets/images/support.webp", import.meta.url).href,
  },
  {
    id: 4,
    title: "کفش های با کیفیت",
    description: "تمام محصولات از برند های معتبر و با کیفیت بالا هستند.",
    icon: new URL("../assets/images/quality.jpg", import.meta.url).href,
  },
]);
</script>

<style scoped>
.features {
  padding: 70px 80px;
  background: #f0f3f8;
  text-align: center;
  border-radius: 20px;
  margin: 50px 0;
}
.features h2 {
  font-size: 28px;
  color: var(--primary);
  margin-bottom: 40px;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}
.features-card {
  background: var(--primary);
  color: #fff;
  padding: 25px 20px;
  border-radius: 16px;
  text-align: center;
  transition: 0.3s;
  cursor: default;
}
.features-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}
.features-card img {
  width: 150px;
  height: 150px;
  margin-bottom: 15px;
}
.features-card h3 {
  font-size: 25px;
  color: var(--accent);
  margin-bottom: 10px;
}
.features-card p {
  font-size: 20px;
  line-height: 1.6;
  color: #f5f5f5;
}
@media (max-width: 1000px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>

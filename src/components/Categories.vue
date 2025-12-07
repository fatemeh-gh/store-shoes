<template>
  <section class="categories">
    <h2>دسته‌بندی محصولات</h2>

    <div class="category-grid">
      <div class="category-card" v-for="cat in categories" :key="cat.id" @click="goTo(cat.slug)">
        <img :src="cat.image" :alt="cat.title" />
        <h3>{{ cat.title }}</h3>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref } from "vue";

const router = useRouter();
const categories = ref([
  {
    id: 1,
    title: "کفش ورزشی",
    slug: "sport",
    image: new URL("../assets/images/sport.jpg", import.meta.url).href,
  },
  {
    id: 2,
    title: "کفش روزمره",
    slug: "daily",
    image: new URL("../assets/images/daily.jpg", import.meta.url).href,
  },
  {
    id: 3,
    title: "کفش زنانه",
    slug: "women",
    image: new URL("../assets/images/women.jpg", import.meta.url).href,
  },
  {
    id: 4,
    title: "کفش مردانه",
    slug: "men",
    image: new URL("../assets/images/men.jpg", import.meta.url).href,
  },
  {
    id: 5,
    title: "کفش کودکان",
    slug: "kids",
    image: new URL("../assets/images/kid.jpg", import.meta.url).href,
  },
  {
    id: 6,
    title: "صندل",
    slug: "sandal",
    image: new URL("../assets/images/sandal.jpg", import.meta.url).href,
  },
]);

function goTo(categorySlug) {
  router.push({ path: "/products", query: { category: categorySlug } }).catch((err) => {
    if (err && err.name !== "NavigationDuplicated") {
      console.error("router push error:", err);
    }
  });
}
</script>

<style scoped>
.categories {
  padding: 60px 80px;
  text-align: center;
}
.categories h2 {
  font-size: 28px;
  color: var(--primary);
  margin-bottom: 40px;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.category-card {
  background: var(--primary-light);
  padding: 25px;
  border-radius: 16px;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.category-card:hover {
  transform: translateY(-8px);
  background: var(--primary);
}

.category-card img {
  width: 120px;
  height: auto;
  margin-bottom: 15px;
}

.category-card h3 {
  font-size: 20px;
  color: var(--accent);
}

@media (max-width: 900px) {
  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .category-grid {
    grid-template-columns: 1fr;
  }
}
</style>

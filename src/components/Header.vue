<template>
  <header class="header">
    <div class="logo">اسپرت کفش</div>

    <nav :class="{ open: mobileMenu }">
      <router-link to="/">خانه</router-link>
      <router-link to="/products">محصولات</router-link>
      <router-link to="/about">درباره ما</router-link>
      <router-link to="/contact">ارتباط با ما</router-link>
      <router-link to="/cart">سبد خرید</router-link>
    </nav>

    <button class="menu-btn" @click="mobileMenu = !mobileMenu">
      <img src="../assets/images/icons8-menu-50.png" alt="menu" />
    </button>
  </header>
</template>

<script setup>
import { ref } from "vue";

const mobileMenu = ref(false);
</script>

<style scoped>
.header {
  width: 100%;
  padding: 20px 40px;
  background: var(--primary);
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative; /* لازم */
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: var(--accent);
}

/* لینک‌ها در دسکتاپ */
nav {
  display: flex;
  gap: 25px;
}

.menu-btn {
  display: none; /* دسکتاپ */
  background: none;
  border: none;
  cursor: pointer;
}

/* موبایل */
@media (max-width: 768px) {
  .menu-btn {
    display: block; /* موبایل */
  }

  nav {
    position: absolute;
    top: 80px;
    right: 0;
    background: var(--primary);
    width: 75%;
    height: calc(100vh - 80px);
    flex-direction: column;
    align-items: center;
    padding: 30px;
    gap: 20px;
    transform: translateX(100%);
    transition: 0.3s ease-in-out;
    z-index: 999;
  }

  nav.open {
    transform: translateX(0);
  }
}
</style>

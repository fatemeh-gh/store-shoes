<template>
  <header class="header">
    <router-link to="/" class="logo">اسپرت کفش</router-link>

    <nav :class="{ open: mobileMenu }">
      <router-link to="/">خانه</router-link>
      <router-link to="/products">محصولات</router-link>
      <router-link to="/about">درباره ما</router-link>
      <router-link to="/contact">ارتباط با ما</router-link>
      <router-link to="/cart">سبد خرید</router-link>
    </nav>
    <!-- دکمه همبرگری-->
    <button class="menu-btn" @click="mobileMenu = !mobileMenu">
      <span :class="{ bar1: true, change: mobileMenu }"></span>
      <span :class="{ bar2: true, change: mobileMenu }"></span>
      <span :class="{ bar3: true, change: mobileMenu }"></span>
    </button>
  </header>
</template>

<script setup>
import { ref } from "vue";

const mobileMenu = ref(false);
</script>

<style scoped>
.header {
  top: 0;
  left: 0;
  right: 0;
  padding: 20px 40px;
  background: var(--primary);
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: fixed;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.logo {
  font-size: 25px;
  font-weight: bold;
  color: var(--accent);
  text-decoration: none;
}

/* لینک‌ها در دسکتاپ */
nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: #ffd700;
  text-decoration: none;
  font-size: 18px;
  font-weight: 500;
  transition: 0.3s;
}

nav a:hover {
  color: #fff;
  transform: scale(1.05);
}

.menu-btn {
  display: none; /* دسکتاپ */
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 28px;
  height: 22px;
  justify-content: space-between;
}

.menu-btn span {
  display: block;
  height: 3px;
  width: 100%;
  background-color: var(--accent);
  border-radius: 3px;
  transition: 0.3s;
}

.menu-btn .change.bar1 {
  transform: rotate(-45deg);
  translate: (-5px, 6px);
}
.menu-btn .change.bar2 {
  opacity: 0;
}
.menu-btn .change.bar3 {
  transform: rotate(-45deg);
  translate: (-5px, 6px);
}
/* موبایل */
@media (max-width: 768px) {
  .menu-btn {
    display: block; /* موبایل */
  }

  nav {
    position: fixed;
    top: 80px;
    right: 0;
    background: var(--primary);
    width: 75%;
    height: calc(100vh - 80px);
    display: flex;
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

<template>
  <section class="hero">
    <div class="content">
      <h1>بهترین کفش های اسپرت برای استایل شما</h1>
      <p>کیفیت، راحتی، طراحی مدرن — همه در فروشگاه اسپرت کفش</p>
      <router-link to="/products" class="btn">مشاهده محصولات</router-link>
    </div>

    <div class="hero-image">
      <img src="@/assets/images/hero-shoes.jpg" alt="اسپرت کفش" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px 80px;
  background: var(--primary);
  color: white;
  border-radius: 0 0 20px 20px;
  margin-top: 100px;
}

.content {
  max-width: 500px;
}

.hero h1 {
  font-size: 42px;
  line-height: 1.4;
  color: var(--accent);
}

.hero p {
  font-size: 18px;
  margin: 20px 0;
}

.btn {
  display: inline-block;
  background: var(--accent);
  padding: 12px 24px;
  color: black;
  text-decoration: none;
  font-weight: bold;
  border-radius: 8px;
  transition: 0.3s;
}

.btn:hover {
  background: #ffd557;
}

.hero-image img {
  width: 380px;
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column-reverse;
    text-align: center;
    padding: 40px 20px;
  }

  .hero-image img {
    width: 260px;
  }
}
</style>

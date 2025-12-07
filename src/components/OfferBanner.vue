<template>
  <section class="offer-banner">
    <div class="offer-content">
      <h3>فروش ویژه</h3>
      <h1>تا 30% تخفیف روی کفش‌های اسپرت</h1>

      <p>
        بهترین مدل‌های اسپرت، مناسب استایل روزمره و ورزشی<br />
        کیفیت بالا، سبک و جذاب
      </p>

      <router-link to="/products" class="btn-offer"> مشاهده محصولات </router-link>
    </div>

    <div class="offer-image">
      <img src="@/assets/images/banner.webp" alt="تخفیف کفش" />
    </div>
  </section>
</template>

<style scoped>
.offer-banner {
  background: linear-gradient(135deg, #0d1b2a, #1b263b);
  padding: 70px 80px;
  border-radius: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  gap: 40px;
  margin: 50px 0;
}

.offer-content {
  max-width: 550px;
}

.offer-content h3 {
  color: var(--accent);
  font-size: 22px;
  margin-bottom: 10px;
}

.offer-content h1 {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 15px;
}

.offer-content p {
  margin: 20px 0;
  line-height: 1.9;
}

.btn-offer {
  display: inline-block;
  background: var(--accent);
  padding: 14px 26px;
  border-radius: 12px;
  font-weight: bold;
  text-decoration: none;
  color: black;
  transition: 0.3s;
}

.btn-offer:hover {
  background: #ffdf70;
}

.offer-image img {
  width: 350px;
  height: auto;
  object-fit: contain;
}

@media (max-width: 900px) {
  .offer-banner {
    flex-direction: column;
    text-align: center;
    padding: 60px 30px;
  }

  .offer-image img {
    width: 260px;
    margin-top: 25px;
  }
}
</style>

<template>
  <section class="about-page">
    <!-- بخش معرفی -->
    <div class="intro">
      <h1>درباره فروشگاه اسپرت کفش</h1>
      <p>
        فروشگاه اسپرت کفش با هدف ارائه کفش های با کیفیت, راحت و مدرن برای تمامی سنین تاسیس شده
        است.<br />
        ما به کیفیت محصولات, طراجی جذاب و تجربه خرید آنلاین سریع و راحت اهمیت می‌دهیم.
      </p>
      <img src="@/assets/images/about.jpg" alt="درباره ما" />
      <!-- مزایا -->
      <div class="advantages">
        <h2>چرا فروشگاه ما؟</h2>
        <div class="adv-grid">
          <div class="adv-card">
            <h3>کیفیت بالا</h3>
            <p>تمام محصولات از بهترین برند ها و با کیفیتی عالی تهیه شده‌اند.</p>
          </div>
          <div class="adv-card">
            <h3>ارسال سریع</h3>
            <p>سفارش شما درکوتاه‌ترین زمان ممکن به دستتان می‌رسد.</p>
          </div>
          <div class="adv-card">
            <h3>پشتیبانی 24/7</h3>
            <p>تیم پشتیبانی ما همیشه آماده پاسخگویی به سوالات شماست.</p>
          </div>
        </div>
      </div>
      <!--تیم ما -->
      <div class="team">
        <h2>تیم ما</h2>
        <div class="team-grid">
          <div class="team-member">
            <img src="@/assets/images/p.webp" alt="اعضای تیم" />
            <h3>علیرضا نورایی</h3>
            <p>مدیر فروشگاه</p>
          </div>
          <div class="team-member">
            <img src="@/assets/images/p.webp" alt="اعضای تیم" />
            <h3>زهرا رضایی</h3>
            <p>مدیر بازاریابی</p>
          </div>
          <div class="team-member">
            <img src="@/assets/images/p.webp" alt="اعضای تیم" />
            <h3>امیر کریمی</h3>
            <p>پشتیبانی مشتریان</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-page {
  padding: 60px 80px;
  color: var(--text-dark);
}
.intro {
  text-align: center;
  margin-bottom: 60px;
}
.intro h1 {
  font-size: 36px;
  color: var(--primary);
  margin-bottom: 20px;
}
.intro p {
  font-size: 18px;
  line-height: 2;
  margin-bottom: 30px;
}
.intro img {
  width: 500px;
  max-width: 100%;
  border-radius: 20px;
}
.advantages {
  margin-bottom: 60px;
  text-align: center;
}
.advantages h2 {
  font-size: 28px;
  color: var(--primary);
  margin-bottom: 40px;
}
.adv-grid {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
  justify-content: center;
}
.adv-card {
  background: var(--primary-light);
  padding: 25px;
  border-radius: 16px;
  width: 280px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
}
.adv-card:hover {
  transform: translateY(-8px);
  background: var(--primary);
  color: white;
}
.adv-card h3 {
  font-size: 20px;
  color: var(--accent);
  margin-bottom: 10px;
}
.adv-card p {
  font-size: 16px;
  line-height: 1.8;
  color: white;
}
.team {
  text-align: center;
}
.team h2 {
  font-size: 28px;
  color: var(--primary);
  margin-bottom: 40px;
}
.team-grid {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
  justify-content: center;
}
.team-member {
  width: 220px;
  text-align: center;
  background: var(--primary-light);
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
}
.team-member:hover {
  transform: translateY(-8px);
  background: var(--primary);
  color: white;
}
.team-member img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 15px;
}
.team-member h3 {
  font-size: 20px;
  color: var(--accent);
  margin-bottom: 5px;
}
.team-member p {
  font-size: 15px;
  color: #fff;
}
@media (max-width: 900px) {
  .adv-grid,
  .team-grid {
    flex-direction: column;
    align-items: center;
  }
}
</style>

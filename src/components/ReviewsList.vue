<template>
  <section class="reviews">
    <h2>نظرات مشتریان</h2>

    <div class="reviews-grid">
      <div class="review-card" v-for="(review, index) in reviews" :key="index">
        <h4>{{ review.name }}</h4>

        <div class="stars">
          <span v-for="n in 5" :key="n" :class="{ active: n <= review.rate }">★</span>
        </div>

        <p>{{ review.comment }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  reviews: Array,
});
</script>

<style scoped>
.reviews {
  padding: 70px 80px;
  text-align: center;
}

.reviews h2 {
  font-size: 28px;
  color: var(--primary);
  margin-bottom: 40px;
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.review-card {
  background: var(--primary-light);
  padding: 25px;
  border-radius: 16px;
  color: white;
  text-align: right;
}

.review-card h4 {
  color: var(--accent);
  margin-bottom: 10px;
}

.stars span {
  color: #555;
  font-size: 18px;
}

.stars span.active {
  color: var(--accent);
}

.review-card p {
  margin-top: 10px;
  line-height: 1.8;
}

@media (max-width: 900px) {
  .reviews-grid {
    grid-template-columns: 1fr;
  }
}
</style>

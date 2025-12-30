<template>
  <section class="add-review">
    <h2>نظر شما</h2>
    <p class="subtitle">تجربه خودتون از خرید را با ما به اشتراک بگذارید:)</p>
    <form @submit.prevent="submitReview">
      <input type="text" placeholder="نام شما" v-model="name" />
      <textarea placeholder="نظر شما..." v-model="comment"></textarea>

      <!-- امتیاز -->
      <div class="rating">
        <span v-for="n in 5" :key="n" @click="rate = n" :class="{ active: n <= rate }">⭐</span>
      </div>
      <button type="submit">ثبت نظر</button>
    </form>
  </section>
</template>

<script setup>
import { ref, defineEmits } from "vue";

const emit = defineEmits(["add-review"]);
const name = ref("");
const comment = ref("");
const rate = ref(0);

const submitReview = () => {
  if (!name.value.trim() || !comment.value.trim()) {
    alert("لطفا نام و نظر خود را وارد کنید.");
    return;
  }
  if (!rate.value) {
    alert("لطفا امتیاز خود را انتخاب کنید ⭐");
    return;
  }
  emit("add-review", {
    name: name.value,
    comment: comment.value,
    rate: rate.value,
  });

  alert("نظر شما با موفقیت ثبت شد 🙏");

  //ریست فرم
  name.value = "";
  comment.value = "";
  rate.value = 0;
};
</script>

<style scoped>
.add-review {
  padding: 70px 80px;
  background: var(--primary);
  color: white;
  text-align: center;
  border-radius: 20px;
  margin: 80px 0;
}
.add-review h2 {
  color: var(--accent);
  font-size: 30px;
  margin-bottom: 10px;
}
.subtitle {
  margin-bottom: 40px;
  color: #ddd;
}
form {
  max-width: 500px;
  margin: auto;
}
input,
textarea {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  margin-bottom: 20px;
  font-size: 15px;
}
textarea {
  min-height: 120px;
  resize: none;
}
.rating {
  margin-bottom: 25px;
}
.rating span {
  font-size: 28px;
  cursor: pointer;
  color: #555;
  transition: 0.2s;
}
.rating span.active {
  color: var(--accent);
}
button {
  width: 100%;
  padding: 14px;
  background: var(--accent);
  color: black;
  font-weight: bold;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}
button:hover {
  background: #ffd557;
}
@media (max-width: 768px) {
  .add-review {
    padding: 50px 25px;
  }
}
</style>

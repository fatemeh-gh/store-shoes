<template>
  <section class="contact-page">
    <h1>تماس با ما</h1>
    <p>هر سوال یا پیشنهادی دارید، می‌توانید از طریق فرم زیر با ما در ارتباط باشید.</p>

    <div class="contact-container">
      <!-- فرم تماس -->
      <form @submit.prevent="submitForm" class="contact-form">
        <input type="text" v-model="name" placeholder="نام شما" required />
        <input type="email" v-model="email" placeholder="ایمیل شما" required />
        <input type="text" v-model="subject" placeholder="موضوع" required />
        <textarea v-model="message" placeholder="پیام شما" required></textarea>
        <button type="submit">ارسال پیام</button>
      </form>

      <!-- اطلاعات تماس -->
      <div class="contact-info">
        <h2>اطلاعات ما</h2>
        <p>ایمیل: info@sportshoes.com</p>
        <p>شماره تماس: ۰۹۱۲۳۴۵۶۷۸۹</p>
        <p>آدرس: اصفهان - خمینی شهر</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const name = ref("");
const email = ref("");
const subject = ref("");
const message = ref("");

const submitForm = () => {
  alert(
    `پیام شما با موفقیت ارسال شد!\nنام: ${name.value}\nایمیل: ${email.value}\nموضوع: ${subject.value}\nپیام: ${message.value}`
  );

  // ریست فرم
  name.value = "";
  email.value = "";
  subject.value = "";
  message.value = "";
};
</script>

<style scoped>
.contact-page {
  padding: 60px 80px;
  text-align: center;
  background: var(--bg-light);
}
.contact-page h1 {
  color: var(--primary);
  font-size: 32px;
  margin-bottom: 10px;
}
.contact-page p {
  margin-bottom: 40px;
  color: var(--text-dark);
}
.contact-container {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;
}
.contact-form {
  flex: 1;
  min-width: 300px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.contact-form input,
.contact-form textarea {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--primary);
  font-size: 15px;
}
.contact-form textarea {
  min-height: 120px;
  resize: none;
}
.contact-form button {
  background: var(--accent);
  color: black;
  font-weight: bold;
  border: none;
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}
.contact-form button:hover {
  background: #ffd557;
}
.contact-info {
  flex: 1;
  min-width: 250px;
  text-align: left;
  color: var(--primary);
}
.contact-info h2 {
  margin-bottom: 15px;
  color: var(--accent);
}
.contact-info p {
  margin-bottom: 10px;
}
@media (max-width: 768px) {
  .contact-container {
    flex-direction: column;
    text-align: center;
  }
  .contact-info {
    text-align: center;
  }
}
</style>

<template>
  <footer class="footer">
    <p>تمامی حقوق برای فروشگاه <strong>اسپرت کفش</strong> محفوظ است. | &copy; {{ year }}</p>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
body,
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.footer {
  padding: 25px 0;
  text-align: center;
  background: var(--primary);
  color: #fff;
  margin-top: auto;
  font-size: 15px;
}
.footer strong {
  color: var(--accent);
}
@media (max-width: 600px) {
  .footer {
    font-size: 13px;
  }
}
</style>

<template>
  <footer class="footer">
    <p>تمامی حقوق برای فروشگاه <strong>اسپرت کفش</strong> محفوظ است. | &copy; {{ year }}</p>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.footer {
  padding: 25px 0;
  text-align: center;
  background: var(--primary);
  color: #fff;
  margin-top: 40px;
  font-size: 15px;
}
.footer strong {
  color: var(--accent);
}
</style>

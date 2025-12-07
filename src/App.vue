<template>
  <RouterView />
</template>

<script setup></script>

<style>
:root {
  --primary: #0a1a33;
  --accent: #d4af37;
  --light: #f9f9f9;
  --dark: #09101f;
  --text: #333;
  --radius: 14px;
}
body {
  margin: 0;
  font-family: "IRANSans", sans-serif;
  background: var(--light);
  direction: rtl;
}
</style>

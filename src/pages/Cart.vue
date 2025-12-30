<template>
  <section class="cart-page">
    <h1>سبد خرید شما</h1>

    <div v-if="cartStore.items.length">
      <table>
        <thead>
          <tr>
            <th>محصول</th>
            <th>قیمت واحد</th>
            <th>تعداد</th>
            <th>جمع</th>
            <th>حذف</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cartStore.items" :key="item.id">
            <td class="product-info">
              <img :src="item.image" :alt="item.title" />
              <span>{{ item.title }}</span>
            </td>
            <td>{{ formatPrice(item.price) }} تومان</td>
            <td>
              <input
                type="number"
                min="1"
                v-model.number="item.quantity"
              />
            </td>
            <td>{{ formatPrice(item.price * item.quantity) }} تومان</td>
            <td>
              <button @click="cartStore.removeFromCart(item.id)">حذف</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="cart-summary">
        <h2>جمع کل: {{ formatPrice(cartStore.totalPrice) }} تومان</h2>
        <button class="checkout-btn">پرداخت</button>
      </div>
    </div>

    <p v-else class="empty-cart">سبد خرید شما خالی است.</p>
  </section>
</template>

<script setup>
import { useCartStore } from "@/stores/cart";

const cartStore = useCartStore();

const formatPrice = (price) => price.toLocaleString("fa-IR");
</script>

<style scoped>
.cart-page {
  padding: 60px 80px;
  color: var(--text-dark);
}
.cart-page h1 {
  font-size: 32px;
  color: var(--primary);
  margin-bottom: 40px;
  text-align: center;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 40px;
}
thead th {
  padding: 12px;
  background: var(--primary);
  color: white;
  text-align: center;
}
tbody td {
  padding: 12px;
  text-align: center;
  border-bottom: 1px solid #ccc;
}
.product-info {
  display: flex;
  align-items: center;
  gap: 15px;
}
.product-info img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  border-radius: 8px;
}
input[type="number"] {
  width: 60px;
  padding: 6px;
  text-align: center;
  border-radius: 8px;
  border: 1px solid #ccc;
}
button {
  padding: 8px 16px;
  border: none;
  background: var(--accent);
  color: black;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}
button:hover {
  background: #ffd557;
}
.cart-summary {
  text-align: right;
  font-size: 20px;
}
.checkout-btn {
  margin-top: 20px;
  padding: 12px 24px;
  font-size: 18px;
}
.empty-cart {
  text-align: center;
  font-size: 20px;
  color: var(--primary);
}
@media (max-width: 900px) {
  table,
  tbody,
  thead,
  tr,
  td,
  th {
    display: block;
  }
  thead {
    display: none;
  }
  tr {
    margin-bottom: 25px;
  }
  td {
    text-align: right;
    padding-left: 50%;
    position: relative;
  }
  td::before {
    content: attr(data-label);
    position: absolute;
    left: 0;
    width: 45%;
    padding-left: 15px;
    font-weight: bold;
  }
  .product-info {
    justify-content: flex-end;
  }
}
</style>

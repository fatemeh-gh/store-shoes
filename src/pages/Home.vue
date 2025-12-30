<template>
  <div>
    <Hero />
    <OfferBanner />
    <Categories />
    <FeaturesSection />
    <ReviewsList :reviews="reviews" />
    <AddReview @add-review="handelAddReview" />
  </div>
</template>

<script setup>
import Hero from "@/components/HeroSection.vue";
import OfferBanner from "@/components/OfferBanner.vue";
import Categories from "@/components/Categories.vue";
import FeaturesSection from "@/components/FeaturesSection.vue";
import AddReview from "@/components/AddReview.vue";
import ReviewsList from "@/components/ReviewsList.vue";
import { ref } from "vue";

const reviews = ref([
  {
    id: 1,
    name: "علی محمدی",
    comment: "کیفیت کفش ها عالی بود, خیلی سزیع هم به دستم رسید.",
    rate: 5,
  },
  {
    id: 2,
    name: "مریم رضایی",
    comment: "بسته بندی شیک, کفش دقیقا همونی بود که میخواستم:)",
    rate: 5,
  },
  {
    id: 3,
    name: "حسین کریمی",
    comment: "قیمت مناسب نسبت به کیفیت حتما دوباره خرید میکنم.",
    rate: 4,
  },
]);

const handelAddReview = (newReview) => {
  reviews.value.push(newReview);
};
</script>

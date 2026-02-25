<template>
  <v-container>
    <h1 class="text-center my-10">منتجاتنا</h1>

    <div class="text-center mb-8">
      <v-btn class="ma-2" @click="filter = 'all'" :class="{ 'v-btn--active': filter === 'all' }">الكل</v-btn>
      <v-btn class="ma-2" @click="filter = 'marble'" :class="{ 'v-btn--active': filter === 'marble' }">رخام</v-btn>
      <v-btn class="ma-2" @click="filter = 'granite'" :class="{ 'v-btn--active': filter === 'granite' }">جرانيت</v-btn>
      <v-btn class="ma-2" @click="filter = 'porcelain'" :class="{ 'v-btn--active': filter === 'porcelain' }">بورسلين</v-btn>
    </div>

    <v-row>
      <v-col v-for="product in filteredProducts" :key="product.id" cols="12" md="4">
        <v-card class="product-card">
          <v-img :src="product.image" height="300" />
          <v-card-title>{{ product.name }}</v-card-title>
          <v-card-subtitle>{{ product.price }} ريال/م²</v-card-subtitle>
          <v-card-actions>
            <v-btn text color="#bfa46f">عرض التفاصيل</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'

const filter = ref('all')

const products = ref([
  { id: 1, name: 'رخام كرارا', category: 'marble', price: 250, image: '/images/still-life-putting-up-decorative-vinyls.jpg' },
  { id: 2, name: 'جرانيت جلاكسي', category: 'granite', price: 180, image: '/images/still-life-putting-up-decorative-vinyls (1).jpg' },
  { id: 3, name: 'بورسلين أبيض', category: 'porcelain', price: 120, image: '/images/futuristic-kitchen-interior-design.jpg' },
  { id: 4, name: 'رخام إمبيرادور', category: 'marble', price: 300, image: '/images/gray-marble.jpg' },
  { id: 5, name: 'جرانيت أسود', category: 'granite', price: 200, image: '/images/natural-marble-texture-composition-close-up.jpg' },
  { id: 6, name: 'بورسلين بيج', category: 'porcelain', price: 130, image: '/images/neon-robot-vacuum-cleaner (1).jpg' },
])

const filteredProducts = computed(() => {
  if (filter.value === 'all') {
    return products.value
  }
  return products.value.filter(p => p.category === filter.value)
})
</script>

<style scoped>
.product-card {
  transition: transform 0.3s;
}
.product-card:hover {
  transform: translateY(-10px);
}
.v-btn--active {
  background-color: #bfa46f;
  color: white;
}
</style>

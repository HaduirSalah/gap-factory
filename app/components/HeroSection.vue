<template>
  <div class="hero">
    <v-container class="text-center">
      <h1 class="text-shadow">جودة تدوم… وأناقة لا تنتهي</h1>
      <p class="text-shadow">أفضل أنواع الرخام والجرانيت والبورسلين بأعلى معايير الجودة</p>
      <v-btn color="white" text-color="black" class="mt-5" size="large" to="/products">
        تصفح المنتجات
      </v-btn>
    </v-container>
  </div>
</template>

<style scoped>
.hero {
  height: 90vh;
  background: url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6') center/cover;
  display: flex;
  align-items: center;
  color: white;
}
.text-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}
</style>
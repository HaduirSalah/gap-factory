<template>
  <v-app rtl>
    <Navbar />
    <v-main>
      <slot />
    </v-main>
  </v-app>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
</script>
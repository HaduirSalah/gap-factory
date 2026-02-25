<template>
  <div>
    <v-app-bar
      app
      :elevation="isScrolled ? 4 : 1"
      :class="['nav-bar', { scrolled: isScrolled }]"
    >
      <v-container class="d-flex align-center justify-space-between">

        <div class="d-flex align-center cursor-pointer" @click="navigateToPath('/')">
          <v-avatar color="#bfa46f" size="48" class="font-weight-bold text-white">
            J
          </v-avatar>
          <div class="d-none d-sm-flex flex-column ms-3">
            <span class="brand-title">مصنع جاب</span>
            <span class="brand-subtitle">للرخام والجرانيت والبورسلين</span>
          </div>
        </div>

        <div v-if="mdAndUp" class="d-flex align-center nav-links">
          <NuxtLink
            v-for="item in links"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            active-class="active-link"
          >
            {{ item.title }}
          </NuxtLink>
        </div>

        <v-spacer />

        <div v-if="mdAndUp" class="d-flex align-center gap-3">
          <v-btn icon="mdi-shopping-outline" variant="text" @click="toggleCart" />
          <v-btn color="#bfa46f" class="text-white px-5" rounded="lg" @click="scrollToContact">
            اطلب عرض سعر
          </v-btn>
        </div>

        <v-app-bar-nav-icon v-if="!mdAndUp" @click="mobileMenuOpen = !mobileMenuOpen" />

      </v-container>
    </v-app-bar>

    <v-navigation-drawer
      v-model="mobileMenuOpen"
      temporary
      location="right"
      width="270"
    >
      <v-list nav>
        <v-list-item
          v-for="item in links"
          :key="item.to"
          :to="item.to"
          :title="item.title"
          @click="mobileMenuOpen = false"
        />
      </v-list>
      <div class="pa-4">
        <v-btn block color="#bfa46f" class="text-white" rounded="lg" @click="mobileMenuOpen = false">
          اطلب عرض سعر
        </v-btn>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useDisplay, navigateTo } from '#imports'

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const { mdAndUp } = useDisplay()

const links = [
  { title: 'الرئيسية', to: '/' },
  { title: 'منتجاتنا', to: '/products' },
  { title: 'مشاريعنا', to: '/projects' },
  { title: 'من نحن', to: '/about' },
  { title: 'اتصل بنا', to: '/contact' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const toggleCart = () => {
  alert('السلة قريبًا ✨')
}

const scrollToContact = () => {
  navigateTo('/contact')
}

const navigateToPath = (path) => navigateTo(path)
</script>

<style scoped>
.nav-bar {
  transition: all 0.3s ease;
  background: white !important;
  border-bottom: 1px solid rgba(191, 164, 111, 0.1);
}

.nav-bar.scrolled {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95) !important;
}

.brand-title {
  font-weight: 700;
  font-size: 1.05rem;
}

.brand-subtitle {
  font-size: 0.7rem;
  color: #bfa46f;
  letter-spacing: 0.5px;
}

.nav-links {
  gap: 0.5rem;
}

.nav-link {
  position: relative;
  padding: 8px 18px;
  font-weight: 600;
  text-decoration: none;
  color: #1a1a1a;
  border-radius: 8px;
  transition: 0.3s;
}

.nav-link:hover {
  color: #bfa46f;
  background: rgba(191, 164, 111, 0.08);
}

.active-link {
  color: #bfa46f;
  background: rgba(191, 164, 111, 0.12);
}
</style>

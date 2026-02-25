<template>
  <div class="main-page">
    <!-- Hero Section Enhanced -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">جودة تدوم… وأناقة لا تنتهي</h1>
          <p class="hero-subtitle">أفضل أنواع الرخام والجرانيت والبورسلين من حول العالم</p>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-number">500+</span>
              <span class="stat-label">نوع مختلف</span>
            </div>
            <div class="stat">
              <span class="stat-number">15+</span>
              <span class="stat-label">سنة خبرة</span>
            </div>
            <div class="stat">
              <span class="stat-number">1000+</span>
              <span class="stat-label">مشروع منجز</span>
            </div>
          </div>
          <div class="hero-cta">
            <button class="btn btn-primary" @click="scrollToProducts">تصفح المنتجات</button>
            <button class="btn btn-secondary" @click="showContactForm">طلب عرض أسعار</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="marble-showcase">
            <div class="marble-card" v-for="(marble, i) in heroMarbles" :key="i" :style="{ backgroundImage: `url(${marble.image})` }">
              <div class="marble-label">{{ marble.name }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Offers Section -->
    <section class="offers-section">
      <div class="container">
        <h2 class="section-title">عروضات خاصة حالاً</h2>
        <div class="offers-grid">
          <div class="offer-card" v-for="offer in featuredOffers" :key="offer.id">
            <div class="offer-badge">خصم {{ offer.discount }}%</div>
            <img :src="offer.image" :alt="offer.name" class="offer-image">
            <div class="offer-content">
              <h3>{{ offer.name }}</h3>
              <p class="offer-desc">{{ offer.description }}</p>
              <div class="offer-price">
                <span class="original-price">{{ offer.originalPrice }} ر.س</span>
                <span class="sale-price">{{ offer.salePrice }} ر.س</span>
              </div>
              <button class="btn btn-small">أضف للسلة</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section with Filter -->
    <section class="products-section" ref="productsSection">
      <div class="container">
        <h2 class="section-title">تصفح منتجاتنا</h2>
        
        <!-- Filter & Search -->
        <div class="products-controls">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="ابحث عن منتج..." 
            class="search-input"
          >
          <div class="filter-buttons">
            <button 
              v-for="cat in categories" 
              :key="cat"
              @click="selectedCategory = cat"
              :class="{ active: selectedCategory === cat }"
              class="filter-btn"
            >
              {{ cat }}
            </button>
          </div>
        </div>

        <!-- Products Grid -->
        <div class="products-grid">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id"
            class="product-card"
            @mouseenter="hoveredProduct = product.id"
            @mouseleave="hoveredProduct = null"
          >
            <div class="product-image-wrapper">
              <img :src="product.image" :alt="product.name" class="product-image">
              <div v-if="product.new" class="product-badge new">جديد</div>
              <div v-if="product.discount" class="product-badge discount">-{{ product.discount }}%</div>
              <div class="quick-view">
                <button @click="openProductDetails(product)" class="btn-icon">عرض التفاصيل</button>
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-type">{{ product.type }}</p>
              <div class="product-origin">مصدر: {{ product.origin }}</div>
              <div class="product-rating">
                <span class="stars">★★★★★</span>
                <span class="rating-count">({{ product.reviews }} تقييم)</span>
              </div>
              <div class="product-price">
                <span v-if="product.discount" class="old-price">{{ product.oldPrice }} ر.س</span>
                <span class="price">{{ product.price }} ر.س</span>
              </div>
              <button class="btn btn-full">أضف للسلة</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="services-section">
      <div class="container">
        <h2 class="section-title">خدماتنا المتكاملة</h2>
        <div class="services-grid">
          <div v-for="service in services" :key="service.id" class="service-card">
            <div class="service-icon" v-html="service.icon"></div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <ul class="service-features">
              <li v-for="feature in service.features" :key="feature">✓ {{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="why-us-section">
      <div class="container">
        <h2 class="section-title">لماذا تختار مصنع جاب؟</h2>
        <div class="why-us-grid">
          <div class="why-card" v-for="reason in whyUs" :key="reason.id">
            <div class="why-number">{{ String(reason.id).padStart(2, '0') }}</div>
            <h3>{{ reason.title }}</h3>
            <p>{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Payment Options Section -->
    <section class="payment-section">
      <div class="container">
        <h2 class="section-title">خيارات الدفع المرنة</h2>
        <div class="payment-grid">
          <div class="payment-card" v-for="plan in paymentPlans" :key="plan.id">
            <h3>{{ plan.name }}</h3>
            <p class="payment-desc">{{ plan.description }}</p>
            <div class="payment-features">
              <div v-for="feature in plan.features" :key="feature" class="feature">
                ✓ {{ feature }}
              </div>
            </div>
            <button class="btn btn-outline">اختر هذا</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
      <div class="container">
        <h2 class="section-title">تقييمات عملائنا</h2>
        <div class="testimonials-grid">
          <div class="testimonial-card" v-for="testimonial in testimonials" :key="testimonial.id">
            <div class="testimonial-stars">★★★★★</div>
            <p class="testimonial-text">{{ testimonial.text }}</p>
            <div class="testimonial-author">
              <img :src="testimonial.avatar" :alt="testimonial.name" class="author-avatar">
              <div>
                <p class="author-name">{{ testimonial.name }}</p>
                <p class="author-project">{{ testimonial.project }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <h2>جاهز لتحويل مشروعك؟</h2>
        <p>تواصل معنا الآن واحصل على استشارة مجانية من فريق الخبراء</p>
        <button class="btn btn-large">اطلب عرض أسعار الآن</button>
      </div>
    </section>

    <!-- Product Details Modal -->
    <transition name="modal">
      <div v-if="selectedProduct" class="product-modal" @click.self="selectedProduct = null">
        <div class="modal-content">
          <button class="close-btn" @click="selectedProduct = null">&times;</button>
          <div class="modal-body">
            <div class="modal-image">
              <img :src="selectedProduct.image" :alt="selectedProduct.name">
            </div>
            <div class="modal-info">
              <h2>{{ selectedProduct.name }}</h2>
              <p class="modal-type">نوع: {{ selectedProduct.type }}</p>
              <p class="modal-origin">المصدر: {{ selectedProduct.origin }}</p>
              <div class="modal-specs" v-if="selectedProduct.specs">
                <h4>المواصفات:</h4>
                <ul>
                  <li v-for="spec in selectedProduct.specs" :key="spec">{{ spec }}</li>
                </ul>
              </div>
              <p class="modal-description">{{ selectedProduct.description }}</p>
              <div class="modal-price">{{ selectedProduct.price }} ر.س</div>
              <button class="btn btn-large">أضف للسلة</button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// State
const selectedCategory = ref('الكل')
const searchQuery = ref('')
const hoveredProduct = ref(null)
const selectedProduct = ref(null)

// Data
const categories = ['الكل', 'رخام', 'جرانيت', 'بورسلين', 'ترافرتينو', 'كوارتزيت']

const productImages = {
  marble: '/images/futuristic-kitchen-interior-design.jpg',
  grayMarble: '/images/gray-marble.jpg',
  granite: '/images/still-life-putting-up-decorative-vinyls (1).jpg',
  porcelain: '/images/porcelain.jpg',
  travertine: '/images/travertine.jpg',
  quartzite: '/images/neon-robot-vacuum-cleaner (1).jpg',
  luxuryHall: '/images/luxury-hotel-reception-hall-office-with-decor-shelf.jpg',
  neonRobot: '/images/neon-robot-vacuum-cleaner.jpg',
  naturalMarble: '/images/natural-marble-texture-composition-close-up.jpg'
}

const heroMarbles = [
  { name: 'كالكتا الإيطالي', image: productImages.luxuryHall },
  { name: 'جالكسي الهندي', image: productImages.naturalMarble },
  { name: 'بورسلين فاخر', image: productImages.marble }
]

const featuredOffers = [
  {
    id: 1,
    name: 'رخام كالكتا براميل',
    description: 'رخام إيطالي فاخر بجودة عالية جداً',
    image: productImages.luxuryHall,
    originalPrice: 450,
    salePrice: 350,
    discount: 22
  },
  {
    id: 2,
    name: 'جرانيت جالكسي أسود',
    description: 'جرانيت هندي صلب وجميل',
    image: productImages.marble,
    originalPrice: 380,
    salePrice: 280,
    discount: 26
  },
  {
    id: 3,
    name: 'بورسلين فخار',
    description: 'بورسلين عالي الجودة ومتين',
    image: productImages.neonRobot,
    originalPrice: 320,
    salePrice: 220,
    discount: 31
  }
]

const products = [
  {
    id: 1,
    name: 'كالكتا الإيطالي الفخم',
    type: 'رخام',
    category: 'رخام',
    price: 350,
    oldPrice: 450,
    discount: 22,
    image: productImages.luxuryHall,
    origin: 'إيطاليا',
    reviews: 156,
    new: true,
    description: 'رخام طبيعي إيطالي فاخر بألوان كريمية وعروق رمادية جميلة',
    specs: ['سمك: 2 سم', 'مقاومة للحرارة', 'سهل التنظيف']
  },
  {
    id: 2,
    name: 'جالكسي أسود هندي',
    type: 'جرانيت',
    category: 'جرانيت',
    price: 280,
    oldPrice: 380,
    discount: 26,
    image: productImages.marble,
    origin: 'الهند',
    reviews: 243,
    description: 'جرانيت هندي أسود بنقاط ذهبية براقة',
    specs: ['صلادة عالية جداً', 'مقاوم للخدش', 'سهل الصيانة']
  },
  {
    id: 3,
    name: 'بورسلين فاخر أبيض',
    type: 'بورسلين',
    category: 'بورسلين',
    price: 220,
    oldPrice: 320,
    discount: 31,
    image: productImages.neonRobot,
    origin: 'إسبانيا',
    reviews: 89,
    description: 'بورسلين إسباني نقي بتصميم حديث',
    specs: ['مقاوم للبقع', 'صديق للبيئة', 'عازل للحرارة']
  },
  {
    id: 4,
    name: 'ترافرتينو تركي بيج',
    type: 'ترافرتينو',
    category: 'ترافرتينو',
    price: 290,
    image: productImages.naturalMarble,
    origin: 'تركيا',
    reviews: 134,
    new: true,
    description: 'ترافرتينو تركي بألوان دافئة وملمس طبيعي',
    specs: ['ألوان دافئة طبيعية', 'مناسب للأرضيات', 'متين وطويل الأمد']
  },
  {
    id: 5,
    name: 'كوارتزيت برازيلي برتقالي',
    type: 'كوارتزيت',
    category: 'كوارتزيت',
    price: 420,
    image: productImages.quartzite,
    origin: 'البرازيل',
    reviews: 76,
    description: 'كوارتزيت برازيلي برتقالي فريد من نوعه',
    specs: ['لا يحتاج إلى معالجة', 'مقاوم للأحماض', 'جميل جداً']
  },
  {
    id: 6,
    name: 'رخام مصري رمادي',
    type: 'رخام',
    category: 'رخام',
    price: 200,
    oldPrice: 250,
    discount: 20,
    image: productImages.granite,
    origin: 'مصر',
    reviews: 198,
    description: 'رخام مصري رمادي اقتصادي وجميل',
    specs: ['سعر اقتصادي', 'ألوان جميلة', 'متين']
  }
]

const services = [
  {
    id: 1,
    title: 'التصميم والاستشارة',
    description: 'فريق متخصص يساعدك في اختيار أفضل الخيارات',
    icon: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 11l3 3L22 4"/></svg>',
    features: ['استشارة مجانية', 'عينات مجانية', 'تصاميم ثلاثية الأبعاد']
  },
  {
    id: 2,
    title: 'القص والتصنيع',
    description: 'أحدث ماكينات للقص بدقة عالية',
    icon: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7v6h6M21 17v-6h-6M6 13a3 3 0 1 0 6 0 3 3 0 0 0-6 0"/></svg>',
    features: ['قص بدقة ليزر', 'معالجة متقدمة', 'سرعة التنفيذ']
  },
  {
    id: 3,
    title: 'التركيب والصيانة',
    description: 'فنيون مختصون لتركيب متقن وآمن',
    icon: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    features: ['فنيون ماهرون', 'تركيب احترافي', 'ضمان العمل']
  }
]

const whyUs = [
  {
    id: 1,
    title: 'خبرة محلية عميقة',
    description: 'فهم عميق لاحتياجات السوق السعودي والعملاء المحليين'
  },
  {
    id: 2,
    title: 'جودة عالية مضمونة',
    description: 'نلتزم بأعلى معايير الجودة في كل منتج'
  },
  {
    id: 3,
    title: 'أسعار تنافسية',
    description: 'أفضل قيمة مقابل الجودة والسعر'
  },
  {
    id: 4,
    title: 'خدمة متكاملة',
    description: 'من الاستشارة إلى التركيب، نحن معك في كل خطوة'
  },
  {
    id: 5,
    title: 'توريد سريع',
    description: 'سرعة توصيل وتسليم محترفة'
  },
  {
    id: 6,
    title: 'دعم عملاء ممتاز',
    description: 'فريق دعم متعاون وسريع الاستجابة 24/7'
  }
]

const paymentPlans = [
  {
    id: 1,
    name: 'الدفع الفوري',
    description: 'ادفع كل المبلغ مرة واحدة',
    features: ['خصم فوري 5%', 'توصيل سريع', 'بدون فائدة']
  },
  {
    id: 2,
    name: 'التقسيط بدون فوائد',
    description: 'قسط مشترياتك حتى 6 أشهر',
    features: ['6 دفعات متساوية', 'بدون فوائد', 'بدون رسوم إضافية']
  },
  {
    id: 3,
    name: 'التمويل البنكي',
    description: 'خدمة سهلها من الراجحي',
    features: ['أسعار فائدة منخفضة', 'موافقة سريعة', 'مرونة في الدفع']
  }
]

const testimonials = [
  {
    id: 1,
    text: 'استخدمت رخام جاب في فيلتي وكانت النتيجة رائعة جداً. الجودة ممتازة والتركيب احترافي',
    name: 'أحمد السعودي',
    project: 'فيلا فاخرة في الرياض',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 2,
    text: 'أفضل سعر وجودة. الفريق متعاون جداً ساعدوني في اختيار الأنسب لمشروعي',
    name: 'فاطمة الدخيل',
    project: 'مطعم فاخر بجدة',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: 3,
    text: 'جودة ممتازة وخدمة رائعة. سأتعامل معهم مرة أخرى بكل تأكيد',
    name: 'محمد الحربي',
    project: 'مشروع سكني كبير',
    avatar: 'https://i.pravatar.cc/150?img=3'
  }
]

// Computed
const filteredProducts = computed(() => {
  return products.filter(p => {
    const matchCategory = selectedCategory.value === 'الكل' || p.category === selectedCategory.value
    const matchSearch = p.name.includes(searchQuery.value) || p.type.includes(searchQuery.value)
    return matchCategory && matchSearch
  })
})

// Methods
function scrollToProducts() {
  document.querySelector('.products-section')?.scrollIntoView({ behavior: 'smooth' })
}

function showContactForm() {
  alert('سيتم فتح نموذج الاتصال قريباً')
}

function openProductDetails(product) {
  selectedProduct.value = product
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.main-page {
  font-family: 'Cairo', 'Segoe UI', sans-serif;
  direction: rtl;
  overflow-x: hidden;
}

/* Hero Section */
.hero {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 20% 50%, rgba(191, 164, 111, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.hero-content {
  container: 90%;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-text h1 {
  font-size: clamp(2.5rem, 8vw, 4rem);
  font-weight: 900;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #bfa46f 0%, #fff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 2rem;
  padding: 2rem 0;
  border-top: 1px solid rgba(191, 164, 111, 0.3);
  border-bottom: 1px solid rgba(191, 164, 111, 0.3);
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: #bfa46f;
  margin-bottom: 0.5rem;
}

.stat-label {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Cairo', sans-serif;
}

.btn-primary {
  background: linear-gradient(135deg, #bfa46f 0%, #d4b896 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(191, 164, 111, 0.3);
}

.btn-secondary {
  background: transparent;
  border: 2px solid #bfa46f;
  color: #bfa46f;
}

.btn-secondary:hover {
  background: rgba(191, 164, 111, 0.1);
}

.hero-visual {
  display: none;
}

@media (min-width: 1200px) {
  .hero-visual {
    display: block;
  }

  .marble-showcase {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    perspective: 1000px;
  }

  .marble-card {
    height: 250px;
    border-radius: 1rem;
    background-size: cover;
    background-position: center;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: flex-end;
    padding: 1rem;
    transform: rotateX(-5deg) rotateZ(-2deg);
    transition: transform 0.3s ease;
  }

  .marble-card:hover {
    transform: rotateX(0deg) rotateZ(0deg);
  }

  .marble-card:nth-child(2) {
    grid-column: 1 / -1;
  }

  .marble-label {
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-size: 0.95rem;
    font-weight: 600;
  }
}

/* Container */
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Section Styles */
.section-title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  text-align: center;
  margin-bottom: 3rem;
  color: #1a1a1a;
  position: relative;
  padding-bottom: 1rem;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: linear-gradient(90deg, #bfa46f 0%, #d4b896 100%);
  border-radius: 2px;
}

/* Offers Section */
.offers-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
}

.offers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.offer-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
}

.offer-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.offer-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #e74c3c;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 700;
  font-size: 0.9rem;
  z-index: 1;
}

.offer-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.offer-content {
  padding: 1.5rem;
}

.offer-content h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #1a1a1a;
}

.offer-desc {
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 1rem;
}

.offer-price {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 1rem;
}

.original-price {
  text-decoration: line-through;
  color: #999;
  font-size: 0.9rem;
}

.sale-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #bfa46f;
}

.btn-small {
  width: 100%;
  padding: 0.6rem;
  background: #bfa46f;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-small:hover {
  background: #a68c5e;
}

/* Products Section */
.products-section {
  padding: 5rem 0;
  background: white;
}

.products-controls {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
}

.search-input {
  flex: 1;
  min-width: 250px;
  padding: 0.75rem 1.5rem;
  border: 2px solid #eee;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: 'Cairo', sans-serif;
  transition: border-color 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #bfa46f;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: 0.6rem 1.5rem;
  border: 2px solid #eee;
  background: white;
  border-radius: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Cairo', sans-serif;
  font-weight: 600;
}

.filter-btn.active {
  background: #bfa46f;
  color: white;
  border-color: #bfa46f;
}

.filter-btn:hover:not(.active) {
  border-color: #bfa46f;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.product-image-wrapper {
  position: relative;
  overflow: hidden;
  height: 220px;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.1);
}

.product-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.4rem 0.8rem;
  border-radius: 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: white;
  z-index: 2;
}

.product-badge.new {
  background: #3498db;
}

.product-badge.discount {
  background: #e74c3c;
}

.quick-view {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .quick-view {
  opacity: 1;
}

.btn-icon {
  background: #bfa46f;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-weight: 600;
  font-family: 'Cairo', sans-serif;
}

.product-info {
  padding: 1.5rem;
}

.product-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.product-type {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.product-origin {
  color: #bfa46f;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
}

.stars {
  color: #f39c12;
}

.rating-count {
  color: #999;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 700;
}

.old-price {
  text-decoration: line-through;
  color: #999;
  font-size: 1rem;
}

.price {
  color: #bfa46f;
}

.btn-full {
  width: 100%;
  padding: 0.75rem;
  background: #bfa46f;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Cairo', sans-serif;
}

.btn-full:hover {
  background: #a68c5e;
}

/* Services Section */
.services-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f9f9f9 0%, #fafafa 100%);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.service-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.service-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.service-icon {
  color: #bfa46f;
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
}

.service-card h3 {
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  color: #1a1a1a;
}

.service-card p {
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.service-features {
  list-style: none;
  text-align: right;
}

.service-features li {
  padding: 0.5rem 0;
  color: #555;
  font-size: 0.95rem;
}

/* Why Us Section */
.why-us-section {
  padding: 5rem 0;
  background: white;
}

.why-us-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.why-card {
  padding: 2rem;
  background: linear-gradient(135deg, rgba(191, 164, 111, 0.05) 0%, rgba(212, 184, 150, 0.05) 100%);
  border-radius: 1rem;
  border-left: 4px solid #bfa46f;
  transition: all 0.3s ease;
}

.why-card:hover {
  transform: translateX(10px);
}

.why-number {
  display: inline-block;
  background: #bfa46f;
  color: white;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.why-card h3 {
  font-size: 1.2rem;
  margin-bottom: 0.75rem;
  color: #1a1a1a;
}

.why-card p {
  color: #666;
  line-height: 1.6;
}

/* Payment Section */
.payment-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f9f9f9 0%, #fafafa 100%);
}

.payment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.payment-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  border: 2px solid #eee;
  transition: all 0.3s ease;
}

.payment-card:hover {
  border-color: #bfa46f;
  box-shadow: 0 10px 30px rgba(191, 164, 111, 0.2);
}

.payment-card h3 {
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  color: #1a1a1a;
}

.payment-desc {
  color: #666;
  margin-bottom: 1.5rem;
}

.payment-features {
  text-align: right;
  margin-bottom: 1.5rem;
}

.feature {
  padding: 0.5rem 0;
  color: #555;
  font-size: 0.95rem;
}

.btn-outline {
  width: 100%;
  padding: 0.75rem;
  background: transparent;
  border: 2px solid #bfa46f;
  color: #bfa46f;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Cairo', sans-serif;
}

.btn-outline:hover {
  background: #bfa46f;
  color: white;
}

/* Testimonials Section */
.testimonials-section {
  padding: 5rem 0;
  background: white;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.testimonial-card {
  background: linear-gradient(135deg, #f9f9f9 0%, #fafafa 100%);
  padding: 2rem;
  border-radius: 1rem;
  border-top: 4px solid #bfa46f;
}

.testimonial-stars {
  color: #f39c12;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.testimonial-text {
  color: #555;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.author-name {
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
}

.author-project {
  font-size: 0.9rem;
  color: #bfa46f;
  margin: 0;
}

/* CTA Section */
.cta-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  color: white;
  text-align: center;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.85);
}

.btn-large {
  padding: 1rem 3rem;
  background: #bfa46f;
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Cairo', sans-serif;
}

.btn-large:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(191, 164, 111, 0.3);
}

/* Product Modal */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.product-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
}

.modal-content {
  background: white;
  border-radius: 1rem;
  max-width: 800px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #666;
  z-index: 10;
}

.modal-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 2rem;
}

.modal-image {
  border-radius: 1rem;
  overflow: hidden;
}

.modal-image img {
  width: 100%;
  height: auto;
}

.modal-info h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.modal-type,
.modal-origin {
  color: #666;
  margin-bottom: 0.5rem;
}

.modal-specs {
  margin: 1.5rem 0;
}

.modal-specs h4 {
  margin-bottom: 0.75rem;
  color: #1a1a1a;
}

.modal-specs ul {
  list-style: none;
  padding: 0;
}

.modal-specs li {
  padding: 0.5rem 0;
  color: #555;
  padding-right: 1rem;
}

.modal-description {
  color: #666;
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.modal-price {
  font-size: 2rem;
  color: #bfa46f;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .hero-stats {
    grid-template-columns: 1fr;
  }

  .hero-cta {
    flex-direction: column;
  }

  .products-controls {
    flex-direction: column;
  }

  .search-input {
    min-width: auto;
    width: 100%;
  }

  .modal-body {
    grid-template-columns: 1fr;
  }

  .filter-buttons {
    width: 100%;
  }

  .filter-btn {
    flex: 1;
    min-width: 100px;
  }
}
</style>

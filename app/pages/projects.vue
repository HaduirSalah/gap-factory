<template>
  <div class="projects-page">
    <!-- Hero Section -->
    <section class="hero-section py-16" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);">
      <v-container class="text-center text-white">
        <h1 class="text-h2 font-weight-bold mb-4">مشاريعنا</h1>
        <p class="text-h6 opacity-85">استعرض أفضل الأعمال والمشاريع التي قمنا بها</p>
      </v-container>
    </section>

    <!-- Filter Section -->
    <section class="py-12">
      <v-container>
        <div class="text-center mb-12">
          <h2 class="text-h3 font-weight-bold mb-2">فلترة المشاريع</h2>
          <div class="w-100 h-1" style="background: linear-gradient(90deg, #bfa46f 0%, #d4b896 100%); max-width: 100px; margin: 1rem auto; border-radius: 2px;"></div>
        </div>
        <v-row class="justify-center mb-8">
          <v-col cols="auto">
            <v-btn
              v-for="category in projectCategories"
              :key="category"
              @click="selectedProjectCategory = category"
              :color="selectedProjectCategory === category ? '#bfa46f' : 'default'"
              :variant="selectedProjectCategory === category ? 'flat' : 'outlined'"
              class="ma-2"
            >
              {{ category }}
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Projects Grid -->
    <section class="py-12 bg-light">
      <v-container>
        <v-row>
          <v-col
            v-for="project in filteredProjects"
            :key="project.id"
            cols="12"
            sm="6"
            lg="4"
            class="py-4"
          >
            <v-card
              class="h-100 project-card"
              elevation="2"
              @click="openProjectDetails(project)"
            >
              <v-img
                :src="project.image"
                height="250"
                cover
                class="position-relative"
              >
                <div class="project-overlay d-flex align-center justify-center">
                  <v-btn
                    icon="mdi-eye"
                    color="white"
                    size="large"
                    variant="plain"
                  />
                </div>
              </v-img>
              <v-card-text>
                <div class="mb-2">
                  <v-chip
                    :label="true"
                    size="small"
                    color="#bfa46f"
                    text-color="white"
                  >
                    {{ project.category }}
                  </v-chip>
                </div>
                <h3 class="text-h6 font-weight-bold mb-2">{{ project.title }}</h3>
                <p class="text-body2 text-gray-600 mb-4">{{ project.description }}</p>
                <div class="d-flex justify-space-between align-center">
                  <span class="text-caption text-gray-500">📍 {{ project.location }}</span>
                  <span class="text-caption font-weight-bold" style="color: #bfa46f;">{{ project.year }}</span>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Stats Section -->
    <section class="py-16" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);">
      <v-container>
        <v-row class="text-center text-white">
          <v-col cols="12" sm="3">
            <div class="mb-4">
              <div class="text-h3 font-weight-bold" style="color: #bfa46f;">{{ stats.projectsCompleted }}+</div>
              <p class="text-h6 opacity-85">مشروع منجز</p>
            </div>
          </v-col>
          <v-col cols="12" sm="3">
            <div class="mb-4">
              <div class="text-h3 font-weight-bold" style="color: #bfa46f;">{{ stats.clientsSatisfied }}+</div>
              <p class="text-h6 opacity-85">عميل راضي</p>
            </div>
          </v-col>
          <v-col cols="12" sm="3">
            <div class="mb-4">
              <div class="text-h3 font-weight-bold" style="color: #bfa46f;">{{ stats.yearsExperience }}+</div>
              <p class="text-h6 opacity-85">سنة خبرة</p>
            </div>
          </v-col>
          <v-col cols="12" sm="3">
            <div class="mb-4">
              <div class="text-h3 font-weight-bold" style="color: #bfa46f;">{{ stats.areaCompleted }}m²</div>
              <p class="text-h6 opacity-85">مساحة مُنفذة</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Project Details Dialog -->
    <v-dialog
      v-model="showProjectModal"
      max-width="900"
      scrollable
    >
      <v-card v-if="selectedProject">
        <v-card-title class="d-flex justify-space-between align-center">
          <span>{{ selectedProject.title }}</span>
          <v-btn icon size="small" @click="showProjectModal = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-divider />
        <v-card-text>
          <v-row>
            <v-col cols="12" md="8">
              <v-img :src="selectedProject.image" aspect-ratio="16/9" cover class="rounded-lg mb-6" />
              <h2 class="text-h5 font-weight-bold mb-4">تفاصيل المشروع</h2>
              <p class="text-body1 mb-6 text-gray-700">{{ selectedProject.fullDescription }}</p>
              
              <h3 class="text-h6 font-weight-bold mb-3">الخدمات المقدمة:</h3>
              <v-list dense class="mb-6">
                <v-list-item
                  v-for="service in selectedProject.services"
                  :key="service"
                  class="mb-2"
                >
                  <template #prepend>
                    <v-icon size="small" color="#bfa46f">mdi-check-circle</v-icon>
                  </template>
                  <span class="text-body2">{{ service }}</span>
                </v-list-item>
              </v-list>

              <h3 class="text-h6 font-weight-bold mb-3">المواد المستخدمة:</h3>
              <v-list dense>
                <v-list-item
                  v-for="material in selectedProject.materials"
                  :key="material"
                  class="mb-2"
                >
                  <template #prepend>
                    <v-icon size="small" color="#bfa46f">mdi-palette</v-icon>
                  </template>
                  <span class="text-body2">{{ material }}</span>
                </v-list-item>
              </v-list>
            </v-col>
            <v-col cols="12" md="4">
              <v-card flat class="mb-6" style="border-left: 4px solid #bfa46f;">
                <v-card-text>
                  <h3 class="text-h6 font-weight-bold mb-4">معلومات المشروع</h3>
                  <div class="mb-4">
                    <p class="text-caption text-gray-600 mb-1">الفئة</p>
                    <p class="text-body2 font-weight-bold">{{ selectedProject.category }}</p>
                  </div>
                  <div class="mb-4">
                    <p class="text-caption text-gray-600 mb-1">الموقع</p>
                    <p class="text-body2 font-weight-bold">{{ selectedProject.location }}</p>
                  </div>
                  <div class="mb-4">
                    <p class="text-caption text-gray-600 mb-1">السنة</p>
                    <p class="text-body2 font-weight-bold">{{ selectedProject.year }}</p>
                  </div>
                  <div class="mb-4">
                    <p class="text-caption text-gray-600 mb-1">المساحة</p>
                    <p class="text-body2 font-weight-bold">{{ selectedProject.area }}m²</p>
                  </div>
                  <v-divider class="my-4" />
                  <v-rating
                    :model-value="5"
                    readonly
                    color="warning"
                    class="mb-4"
                  />
                  <p class="text-caption text-gray-600">{{ selectedProject.clientName }} - {{ selectedProject.clientType }}</p>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const selectedProjectCategory = ref('الكل')
const selectedProject = ref(null)
const showProjectModal = ref(false)

const projectCategories = ['الكل', 'فيلا', 'فندق', 'مطعم', 'مكتب', 'عام']

const projects = [
  {
    id: 1,
    title: 'فيلا فاخرة بالرياض',
    category: 'فيلا',
    description: 'مشروع فيلا حديث بتصاميم عصرية فاخرة',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80',
    location: 'الرياض',
    year: 2023,
    area: 450,
    fullDescription: 'فيلا فاخرة تم تطويرها بأحدث التصاميم الحديثة. تضم الفيلا مدخلاً رائعاً مع أرضيات من الرخام الإيطالي الفخم، وجدران مزينة بالجرانيت الهندي الأسود. المشروع تضمن استخدام أجود الخامات من حول العالم.',
    services: ['تصميم شامل', 'قص وتصنيع', 'تركيب احترافي', 'معالجة وحماية'],
    materials: ['رخام كالكتا الإيطالي', 'جرانيت جالكسي أسود', 'بورسلين إسباني'],
    clientName: 'أحمد السعودي',
    clientType: 'عميل خاص'
  },
  {
    id: 2,
    title: 'فندق خمس نجوم بجدة',
    category: 'فندق',
    description: 'مشروع فندق فاخر مع أنقى الخامات',
    image: 'https://images.unsplash.com/photo-1577720643272-265f434e4c1d?w=800&q=80',
    location: 'جدة',
    year: 2023,
    area: 8500,
    fullDescription: 'مشروع فندق سياحي فاخر من فئة الخمس نجوم. تم تصميمه بأحدث المعايير العالمية مع استخدام أفخم أنواع الرخام والجرانيت. المشروع شمل تركيب أرضيات وجدران وأسطح بمختلف أنحاء الفندق.',
    services: ['تصميم معماري', 'توريد مواد', 'قص بدقة ليزر', 'تركيب متخصص', 'الجودة والمتابعة'],
    materials: ['رخام براتشيو أفيوريتو', 'جرانيت برازيلي أحمر', 'كوارتزيت برازيلي', 'بورسلين إسباني'],
    clientName: 'مجموعة فنادق السعد',
    clientType: 'شركة سياحية'
  },
  {
    id: 3,
    title: 'مطعم فاخر بالدمام',
    category: 'مطعم',
    description: 'مطعم عصري بتصاميم راقية وفاخرة',
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80',
    location: 'الدمام',
    year: 2022,
    area: 520,
    fullDescription: 'مطعم فاخر يجمع بين الأناقة والفخامة. تم تزيينه بأرضيات من البورسلين الإسباني عالي الجودة وجدران من الرخام المصري الرمادي الفاخر. المشروع ركز على الحصول على أفضل أداء وسلامة.',
    services: ['استشارة تصميمية', 'توريد المواد', 'التركيب الاحترافي'],
    materials: ['بورسلين إسباني أبيض', 'رخام مصري رمادي', 'جرانيت سعودي'],
    clientName: 'فاطمة الدخيل',
    clientType: 'صاحبة مشروع'
  },
  {
    id: 4,
    title: 'مقر شركة عملاقة',
    category: 'مكتب',
    description: 'مشروع مقر شركة بمعايير عالمية',
    image: 'https://images.unsplash.com/photo-1604700520502-85ad8d20caf8?w=800&q=80',
    location: 'الرياض',
    year: 2023,
    area: 3200,
    fullDescription: 'مقر شركة عملاقة تم تطويره وفق أحدث المعايير الدولية. المشروع تضمن أرضيات حديثة من الترافرتينو التركي الفاخر، مع جدران من الرخام الإيطالي الفاخر والجرانيت الهندي الأسود.',
    services: ['تصميم المساحات', 'توريد وتركيب', 'إشراف هندسي'],
    materials: ['ترافرتينو تركي', 'رخام كالكتا الإيطالي', 'جرانيت جالكسي أسود'],
    clientName: 'شركة الثقة الدولية',
    clientType: 'شركة كبرى'
  },
  {
    id: 5,
    title: 'مركز تجاري ضخم',
    category: 'عام',
    description: 'مشروع مركز تجاري بمساحة شاسعة',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    location: 'جدة',
    year: 2022,
    area: 12000,
    fullDescription: 'مركز تجاري ضخم يضم عشرات المتاجر والمحلات. المشروع تضمن تركيب أرضيات وجدران بمختلف أنواع الرخام والجرانيت والبورسلين. تم التركيز على الجودة والسرعة في التنفيذ.',
    services: ['توريد ضخم', 'تنفيذ سريع', 'مراقبة الجودة'],
    materials: ['رخام متنوع', 'جرانيت متعدد الأنواع', 'بورسلين متنوع', 'كوارتزيت'],
    clientName: 'مجموعة الدرة للتطوير',
    clientType: 'مطور عقاري'
  },
  {
    id: 6,
    title: 'قصر ملكي فاخر',
    category: 'فيلا',
    description: 'قصر ملكي بأفخم الخامات العالمية',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    location: 'الرياض',
    year: 2023,
    area: 2500,
    fullDescription: 'قصر ملكي فاخر تم تطويره بأفخم الخامات العالمية. المشروع تضمن استيراد أفضل أنواع الرخام من إيطاليا وفرنسا وتركيا. كل التفاصيل تم الاهتمام بها بعناية فائقة.',
    services: ['استيراد خاص', 'تصميم حصري', 'تركيب ملكي', 'صيانة دائمة'],
    materials: ['رخام إيطالي فخم', 'جرانيت نرويجي', 'كوارتزيت برازيلي فاخر'],
    clientName: 'صاحب السمو الملكي',
    clientType: 'مشروع خاص'
  }
]

const stats = {
  projectsCompleted: 1000,
  clientsSatisfied: 800,
  yearsExperience: 15,
  areaCompleted: 50000
}

const filteredProjects = computed(() => {
  if (selectedProjectCategory.value === 'الكل') {
    return projects
  }
  return projects.filter(p => p.category === selectedProjectCategory.value)
})

function openProjectDetails(project) {
  selectedProject.value = project
  showProjectModal.value = true
}
</script>

<style scoped>
.bg-light {
  background-color: #fafafa;
}

.position-relative {
  position: relative;
}

.project-card {
  cursor: pointer;
  transition: all 0.3s ease;
}

.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15) !important;
}

.project-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.text-gray-600 {
  color: #666;
}

.text-gray-700 {
  color: #555;
}

.text-gray-500 {
  color: #999;
}

.opacity-85 {
  opacity: 0.85;
}

.rounded-lg {
  border-radius: 0.5rem;
}

.w-100 {
  width: 100%;
}

.h-1 {
  height: 1px;
}

.ma-2 {
  margin: 0.5rem;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mb-3 {
  margin-bottom: 1rem;
}

.mb-4 {
  margin-bottom: 1.5rem;
}

.mb-6 {
  margin-bottom: 2rem;
}

.my-4 {
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
}

.py-4 {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.py-12 {
  padding-top: 3rem;
  padding-bottom: 3rem;
}

.py-16 {
  padding-top: 4rem;
  padding-bottom: 4rem;
}
</style>
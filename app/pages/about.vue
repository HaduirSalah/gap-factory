<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="hero-section py-16" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);">
      <v-container class="text-center text-white">
        <h1 class="text-h2 font-weight-bold mb-4">من نحن</h1>
        <p class="text-h6 opacity-85">تعرف على مصنع جاب وقصة نجاحنا</p>
      </v-container>
    </section>

    <!-- About Us Section -->
    <section class="py-16">
      <v-container>
        <v-row class="align-center">
          <v-col cols="12" md="6" class="mb-8 mb-md-0">
            <v-img
              src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80"
              aspect-ratio="4/3"
              cover
              class="rounded-lg"
            />
          </v-col>
          <v-col cols="12" md="6">
            <h2 class="text-h3 font-weight-bold mb-4">مصنع جاب</h2>
            <p class="text-h6 mb-4" style="color: #bfa46f; font-weight: 600;">الرخام والجرانيت والبورسلين من حول العالم</p>
            <p class="text-body1 mb-4 text-gray-700">
              مصنع جاب هي شركة متخصصة في استيراد وتوريد أفضل أنواع الرخام والجرانيت والبورسلين من حول العالم. 
              نحن نعمل منذ أكثر من 15 سنة في تقديم خدمات تتسم بالجودة العالية والمهنية في كل خطوة.
            </p>
            <p class="text-body1 mb-6 text-gray-700">
              فريقنا المتخصص يضم خبراء في مجال الرخام والجرانيت والتصميم الداخلي. نحن ملتزمون بتقديم أفضل الحلول 
              للعملاء الذين يرغبون في تحويل مشاريعهم إلى مشاريع فاخرة وراقية.
            </p>
            <v-row>
              <v-col cols="6">
                <div class="mb-4">
                  <div class="text-h5 font-weight-bold" style="color: #bfa46f;">15+</div>
                  <p class="text-body2 text-gray-600">سنة خبرة</p>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="mb-4">
                  <div class="text-h5 font-weight-bold" style="color: #bfa46f;">500+</div>
                  <p class="text-body2 text-gray-600">نوع منتج</p>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="mb-4">
                  <div class="text-h5 font-weight-bold" style="color: #bfa46f;">1000+</div>
                  <p class="text-body2 text-gray-600">مشروع منجز</p>
                </div>
              </v-col>
              <v-col cols="6">
                <div class="mb-4">
                  <div class="text-h5 font-weight-bold" style="color: #bfa46f;">800+</div>
                  <p class="text-body2 text-gray-600">عميل راضي</p>
                </div>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Mission & Vision -->
    <section class="py-16 bg-light">
      <v-container>
        <h2 class="text-center text-h3 font-weight-bold mb-12">رؤيتنا ورسالتنا</h2>
        <v-row>
          <v-col cols="12" md="6" class="mb-8 mb-md-0">
            <v-card elevation="2" class="h-100">
              <v-card-text class="pa-8">
                <div class="text-center mb-4">
                  <v-icon size="48" color="#bfa46f">mdi-eye</v-icon>
                </div>
                <h3 class="text-h5 font-weight-bold text-center mb-4">رؤيتنا</h3>
                <p class="text-body1 text-gray-700 text-center">
                  أن نكون الشركة الرائدة في السعودية في مجال توريد الرخام والجرانيت بأعلى معايير الجودة والخدمة. 
                  نسعى لتحويل كل مشروع إلى تحفة فنية تعكس الأناقة والفخامة.
                </p>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="6">
            <v-card elevation="2" class="h-100">
              <v-card-text class="pa-8">
                <div class="text-center mb-4">
                  <v-icon size="48" color="#bfa46f">mdi-target</v-icon>
                </div>
                <h3 class="text-h5 font-weight-bold text-center mb-4">رسالتنا</h3>
                <p class="text-body1 text-gray-700 text-center">
                  تقديم منتجات وخدمات متكاملة تجمع بين الجودة العالية والأسعار المنافسة والخدمة المتميزة. 
                  نلتزم برضا العميل وتحقيق أحلامه في كل مشروع.
                </p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Team Section -->
    <section class="py-16">
      <v-container>
        <h2 class="text-center text-h3 font-weight-bold mb-12">فريقنا</h2>
        <v-row>
          <v-col
            v-for="member in teamMembers"
            :key="member.id"
            cols="12"
            sm="6"
            lg="4"
            class="mb-8"
          >
            <v-card elevation="2" class="text-center h-100">
              <v-img
                :src="member.image"
                height="250"
                cover
              />
              <v-card-text class="pa-6">
                <h3 class="text-h6 font-weight-bold mb-1">{{ member.name }}</h3>
                <p class="text-body2 mb-3" style="color: #bfa46f; font-weight: 600;">{{ member.position }}</p>
                <p class="text-body2 text-gray-600 mb-4">{{ member.description }}</p>
                <v-divider class="mb-4" />
                <p class="text-caption text-gray-500">{{ member.experience }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Values Section -->
    <section class="py-16 bg-light">
      <v-container>
        <h2 class="text-center text-h3 font-weight-bold mb-12">قيمنا الأساسية</h2>
        <v-row>
          <v-col
            v-for="value in coreValues"
            :key="value.id"
            cols="12"
            sm="6"
            lg="3"
            class="mb-8"
          >
            <v-card elevation="2" :style="{ borderTop: '4px solid #bfa46f' }" class="text-center h-100">
              <v-card-text class="pa-8">
                <v-icon size="40" color="#bfa46f" class="mb-4">{{ value.icon }}</v-icon>
                <h3 class="text-h6 font-weight-bold mb-3">{{ value.title }}</h3>
                <p class="text-body2 text-gray-600">{{ value.description }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Certifications -->
    <section class="py-16">
      <v-container>
        <h2 class="text-center text-h3 font-weight-bold mb-12">الشهادات والاعتمادات</h2>
        <v-row class="justify-center">
          <v-col
            v-for="cert in certifications"
            :key="cert.id"
            cols="12"
            sm="6"
            lg="4"
            class="mb-8"
          >
            <v-card elevation="2" class="text-center h-100">
              <v-card-text class="pa-8">
                <v-icon size="60" color="#bfa46f" class="mb-4">{{ cert.icon }}</v-icon>
                <h3 class="text-h6 font-weight-bold mb-2">{{ cert.title }}</h3>
                <p class="text-body2 text-gray-600 mb-2">{{ cert.issuer }}</p>
                <p class="text-caption text-gray-500">{{ cert.year }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- CTA Section -->
    <section class="py-16" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);">
      <v-container class="text-center text-white">
        <h2 class="text-h3 font-weight-bold mb-4">هل تريد التعاون معنا؟</h2>
        <p class="text-h6 mb-8 opacity-85">تواصل معنا الآن واستفسر عن فرص التعاون والعمل</p>
        <v-row class="justify-center gap-4">
          <v-col cols="auto">
            <v-btn
              color="#bfa46f"
              size="large"
              class="text-white"
              prepend-icon="mdi-email"
              @click="$router.push('/contact')"
            >
              اتصل بنا
            </v-btn>
          </v-col>
          <v-col cols="auto">
            <v-btn
              variant="outlined"
              color="white"
              size="large"
              prepend-icon="mdi-phone"
            >
              +966531972124
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const teamMembers = [
  {
    id: 1,
    name: 'محمود جاب',
    position: 'المؤسس والمدير العام',
    description: 'خبير في مجال الرخام والجرانيت بتجربة تزيد عن 15 سنة',
    image: 'https://i.pravatar.cc/400?img=10',
    experience: '15+ سنة في المجال'
  },
  {
    id: 2,
    name: 'علياء محمد',
    position: 'مدير العمليات',
    description: 'مسؤولة عن تنسيق المشاريع وضمان الجودة',
    image: 'https://i.pravatar.cc/400?img=20',
    experience: '10+ سنة في المجال'
  },
  {
    id: 3,
    name: 'أحمد خالد',
    position: 'مهندس الإشراف',
    description: 'إشراف هندسي على جميع المشاريع والتطبيق الفني',
    image: 'https://i.pravatar.cc/400?img=30',
    experience: '12+ سنة في المجال'
  }
]

const coreValues = [
  {
    id: 1,
    title: 'الجودة',
    description: 'نلتزم بأعلى معايير الجودة في كل منتج وخدمة',
    icon: 'mdi-star'
  },
  {
    id: 2,
    title: 'الأمانة',
    description: 'التزام كامل نحو عملائنا وشركائنا في العمل',
    icon: 'mdi-shield-check'
  },
  {
    id: 3,
    title: 'الابتكار',
    description: 'البحث المستمر عن حلول وأفكار جديدة ومبتكرة',
    icon: 'mdi-lightbulb'
  },
  {
    id: 4,
    title: 'الاحترافية',
    description: 'الأداء الاحترافي والمتقن في كل عملنا',
    icon: 'mdi-briefcase'
  }
]

const certifications = [
  {
    id: 1,
    title: 'شهادة ISO 9001',
    issuer: 'معهد المواصفات والجودة',
    year: '2021',
    icon: 'mdi-certificate'
  },
  {
    id: 2,
    title: 'رخصة توريد رسمية',
    issuer: 'وزارة التجارة السعودية',
    year: '2020',
    icon: 'mdi-license'
  },
  {
    id: 3,
    title: 'عضو غرفة التجارة',
    issuer: 'غرفة جدة الصناعية',
    year: '2022',
    icon: 'mdi-handshake'
  }
]
</script>

<style scoped>
.bg-light {
  background-color: #fafafa;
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

.mb-1 {
  margin-bottom: 0.25rem;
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

.mb-8 {
  margin-bottom: 2.5rem;
}

.mb-12 {
  margin-bottom: 3rem;
}

.mb-md-0 {
  margin-bottom: 0;
}

.pa-6 {
  padding: 1.5rem;
}

.pa-8 {
  padding: 2rem;
}

.py-16 {
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.h-100 {
  height: 100%;
}

.gap-4 {
  gap: 1rem;
}
</style>
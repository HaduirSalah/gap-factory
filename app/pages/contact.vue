<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="hero-section py-16" style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);">
      <v-container class="text-center text-white">
        <h1 class="text-h2 font-weight-bold mb-4">اتصل بنا</h1>
        <p class="text-h6 opacity-85">نحن هنا لمساعدتك وسماع استفساراتك</p>
      </v-container>
    </section>

    <!-- Contact Info Section -->
    <section class="py-16">
      <v-container>
        <v-row class="mb-12">
          <v-col
            v-for="info in contactInfo"
            :key="info.id"
            cols="12"
            sm="6"
            lg="3"
            class="mb-6"
          >
            <v-card elevation="2" class="text-center h-100">
              <v-card-text class="pa-8">
                <v-icon size="48" color="#bfa46f" class="mb-4">{{ info.icon }}</v-icon>
                <h3 class="text-h6 font-weight-bold mb-3">{{ info.title }}</h3>
                <p v-if="info.details" class="text-body2 text-gray-600">{{ info.details }}</p>
                <a
                  v-if="info.link"
                  :href="info.link"
                  class="text-decoration-none font-weight-bold"
                  style="color: #bfa46f;"
                >
                  {{ info.linkText }}
                </a>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Contact Form Section -->
    <section class="py-16 bg-light">
      <v-container>
        <v-row>
          <!-- Map -->
          <v-col cols="12" lg="6" class="mb-8 mb-lg-0">
            <div style="height: 400px; border-radius: 0.5rem; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
              <iframe
                width="100%"
                height="100%"
                style="border: none;"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.5522150980217!2d46.64915!3d24.855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2efd00000000cd%3A0x1234567890!2sJeddah%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1234567890"
                allowfullscreen=""
                loading="lazy"
              ></iframe>
            </div>
          </v-col>

          <!-- Form -->
          <v-col cols="12" lg="6">
            <v-card elevation="2" class="h-100">
              <v-card-text class="pa-8">
                <h2 class="text-h5 font-weight-bold mb-6">أرسل لنا رسالة</h2>
                <v-form ref="form">
                  <!-- Name -->
                  <v-text-field
                    v-model="formData.name"
                    label="اسمك الكامل"
                    variant="outlined"
                    prepend-inner-icon="mdi-account"
                    class="mb-4"
                    :rules="[v => !!v || 'الاسم مطلوب']"
                  />

                  <!-- Email -->
                  <v-text-field
                    v-model="formData.email"
                    label="بريدك الإلكتروني"
                    variant="outlined"
                    type="email"
                    prepend-inner-icon="mdi-email"
                    class="mb-4"
                    :rules="[
                      v => !!v || 'البريد الإلكتروني مطلوب',
                      v => /.+@.+\..+/.test(v) || 'البريد الإلكتروني غير صحيح'
                    ]"
                  />

                  <!-- Phone -->
                  <v-text-field
                    v-model="formData.phone"
                    label="رقم الهاتف"
                    variant="outlined"
                    prepend-inner-icon="mdi-phone"
                    class="mb-4"
                    :rules="[v => !!v || 'رقم الهاتف مطلوب']"
                  />

                  <!-- Subject -->
                  <v-text-field
                    v-model="formData.subject"
                    label="الموضوع"
                    variant="outlined"
                    prepend-inner-icon="mdi-pencil"
                    class="mb-4"
                    :rules="[v => !!v || 'الموضوع مطلوب']"
                  />

                  <!-- Message -->
                  <v-textarea
                    v-model="formData.message"
                    label="الرسالة"
                    variant="outlined"
                    prepend-inner-icon="mdi-message"
                    rows="5"
                    class="mb-6"
                    :rules="[v => !!v || 'الرسالة مطلوبة']"
                  />

                  <!-- Submit Button -->
                  <v-btn
                    color="#bfa46f"
                    size="large"
                    class="text-white w-100"
                    @click="submitForm"
                  >
                    إرسال الرسالة
                  </v-btn>
                </v-form>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Working Hours Section -->
    <section class="py-16">
      <v-container>
        <v-row>
          <v-col cols="12" md="6">
            <v-card elevation="2" class="h-100">
              <v-card-text class="pa-8">
                <h2 class="text-h5 font-weight-bold mb-6">ساعات العمل</h2>
                <v-list dense>
                  <v-list-item
                    v-for="(hours, day) in workingHours"
                    :key="day"
                    class="mb-3"
                  >
                    <template #prepend>
                      <v-icon size="small" color="#bfa46f">mdi-calendar-clock</v-icon>
                    </template>
                    <span class="font-weight-bold">{{ day }}:</span>
                    <span class="ml-auto">{{ hours }}</span>
                  </v-list-item>
                </v-list>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card elevation="2" class="h-100">
              <v-card-text class="pa-8">
                <h2 class="text-h5 font-weight-bold mb-6">اتبعنا على وسائل التواصل</h2>
                <div class="d-flex flex-wrap gap-4">
                  <v-btn
                    v-for="social in socialLinks"
                    :key="social.id"
                    :icon="social.icon"
                    :href="social.link"
                    target="_blank"
                    color="#bfa46f"
                    size="large"
                    variant="tonal"
                  />
                </div>
                <v-divider class="my-8" />
                <h3 class="text-body1 font-weight-bold mb-3">أو تابعنا مباشرة:</h3>
                <p class="text-body2 text-gray-600 mb-2">
                  📱 WhatsApp: <a href="https://wa.me/966531972124" class="text-decoration-none" style="color: #bfa46f;">+966531972124</a>
                </p>
                <p class="text-body2 text-gray-600">
                  💬 Telegram: <a href="https://t.me/gabmarble" class="text-decoration-none" style="color: #bfa46f;">@gabmarble</a>
                </p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- FAQ Section -->
    <section class="py-16 bg-light">
      <v-container>
        <h2 class="text-center text-h3 font-weight-bold mb-12">الأسئلة الشائعة</h2>
        <v-row>
          <v-col cols="12" lg="8" class="mx-auto">
            <v-expansion-panels>
              <v-expansion-panel
                v-for="(faq, index) in faqs"
                :key="index"
              >
                <template #title>
                  <h3 class="text-body1 font-weight-bold">{{ faq.question }}</h3>
                </template>
                <template #text>
                  <p class="text-body2 text-gray-700">{{ faq.answer }}</p>
                </template>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Success Message -->
    <v-snackbar
      v-model="showSuccess"
      color="success"
      duration="4000"
    >
      تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref(null)
const showSuccess = ref(false)

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const contactInfo = [
  {
    id: 1,
    title: 'الهاتف',
    icon: 'mdi-phone',
    details: '+966 53 197 2124',
    link: 'tel:+966531972124',
    linkText: 'اتصل الآن'
  },
  {
    id: 2,
    title: 'البريد الإلكتروني',
    icon: 'mdi-email',
    details: 'info@gabmarble.com',
    link: 'mailto:info@gabmarble.com',
    linkText: 'أرسل بريد'
  },
  {
    id: 3,
    title: 'الموقع',
    icon: 'mdi-map-marker',
    details: 'جدة، السعودية'
  },
  {
    id: 4,
    title: 'WhatsApp',
    icon: 'mdi-whatsapp',
    details: 'رسالة سريعة',
    link: 'https://wa.me/966531972124',
    linkText: 'راسل الآن'
  }
]

const workingHours = {
  'السبت - الخميس': '9:00 ص - 10:00 م',
  'الجمعة': '2:00 م - 10:00 م',
  'الإجازات': 'مغلق'
}

const socialLinks = [
  {
    id: 1,
    icon: 'mdi-facebook',
    link: 'https://facebook.com/gabmarble'
  },
  {
    id: 2,
    icon: 'mdi-instagram',
    link: 'https://instagram.com/gabmarble'
  },
  {
    id: 3,
    icon: 'mdi-twitter',
    link: 'https://twitter.com/gabmarble'
  },
  {
    id: 4,
    icon: 'mdi-linkedin',
    link: 'https://linkedin.com/company/gabmarble'
  }
]

const faqs = [
  {
    question: 'ما هي أنواع الرخام التي تقدمونها؟',
    answer: 'نقدم أكثر من 500 نوع من الرخام والجرانيت والبورسلين من حول العالم، بما فيها الأنواع الفاخرة والاقتصادية.'
  },
  {
    question: 'هل تقدمون خدمة التسليم إلى جميع مدن السعودية؟',
    answer: 'نعم، نوفر خدمة التسليم إلى جميع مدن المملكة العربية السعودية مع فريق متخصص في النقل والتركيب.'
  },
  {
    question: 'كم مدة تنفيذ المشروع؟',
    answer: 'تختلف مدة التنفيذ حسب حجم المشروع، لكن عادة ما تكون بين أسبوع إلى ثلاثة أسابيع من بدء العمل.'
  },
  {
    question: 'هل تقدمون خدمات الاستشارة المجانية؟',
    answer: 'نعم، نقدم استشارات مجانية وعينات مجانية لمساعدتك في اختيار أفضل الخيارات لمشروعك.'
  },
  {
    question: 'هل يوجد ضمان على المنتجات؟',
    answer: 'نعم، نوفر ضمان على جميع المنتجات والتركيب لمدة سنة واحدة من تاريخ التسليم.'
  },
  {
    question: 'كيف يمكن الحصول على عرض أسعار؟',
    answer: 'يمكنك التواصل معنا عبر الهاتف أو البريد الإلكتروني أو نموذج الاتصال على الموقع، وسنرسل لك عرض أسعار خلال 24 ساعة.'
  }
]

async function submitForm() {
  const isValid = await form.value?.validate()
  
  if (isValid) {
    // في التطبيق الفعلي، ستصل الرسالة إلى خادم
    console.log('Form Data:', formData.value)
    
    // إظهار رسالة النجاح
    showSuccess.value = true
    
    // إعادة تعيين النموذج
    formData.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
    form.value?.reset()
  }
}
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

.mb-lg-0 {
  margin-bottom: 0;
}

.ml-auto {
  margin-left: auto;
}

.my-8 {
  margin-top: 2rem;
  margin-bottom: 2rem;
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

.w-100 {
  width: 100%;
}

.gap-4 {
  gap: 1rem;
}

.mx-auto {
  margin-left: auto;
  margin-right: auto;
}

.text-decoration-none {
  text-decoration: none;
}
</style>
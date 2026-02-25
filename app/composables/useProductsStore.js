// composables/useProductsStore.js
// نظام إدارة البيانات والمنتجات

import { ref, computed } from 'vue'

export const useProductsStore = () => {
  const productImages = {
    neonRobot: '/images/luxury-hotel-reception-hall-office-with-decor-shelf.jpg',
    grayMarble: '/images/gray-marble.jpg',
    marble: '/images/marble.jpg',
    granite: '/images/still-life-putting-up-decorative-vinyls.jpg',
    porcelain: '/images/porcelain.jpg',
    travertine: '/images/travertine.jpg',
    quartzite: '/images/quartzite.jpg'
  }

  // جميع المنتجات في قاعدة البيانات
  const allProducts = ref([
    // الرخام
    {
      id: 1,
      name: 'كالكتا الإيطالي الفخم',
      type: 'رخام',
      category: 'رخام',
      price: 350,
      oldPrice: 450,
      discount: 22,
      image: productImages.neonRobot,
      origin: 'إيطاليا',
      reviews: 156,
      new: true,
      featured: true,
      rating: 4.8,
      description: 'رخام طبيعي إيطالي فاخر بألوان كريمية وعروق رمادية جميلة',
      specs: ['سمك: 2 سم', 'مقاومة للحرارة', 'سهل التنظيف'],
      stock: 45,
      tags: ['فاخر', 'إيطالي', 'تقليدي']
    },
    {
      id: 2,
      name: 'رخام مصري رمادي',
      type: 'رخام',
      category: 'رخام',
      price: 200,
      oldPrice: 250,
      discount: 20,
      image: productImages.grayMarble,
      origin: 'مصر',
      reviews: 198,
      featured: false,
      rating: 4.5,
      description: 'رخام مصري رمادي اقتصادي وجميل',
      specs: ['سعر اقتصادي', 'ألوان جميلة', 'متين'],
      stock: 120,
      tags: ['اقتصادي', 'مصري']
    },
    {
      id: 3,
      name: 'براتشيو أفيوريتو الإيطالي',
      type: 'رخام',
      category: 'رخام',
      price: 420,
      oldPrice: 520,
      discount: 19,
      image: productImages.marble,
      origin: 'إيطاليا',
      reviews: 89,
      new: false,
      featured: true,
      rating: 4.7,
      description: 'رخام إيطالي فاخر جداً بألوان دافئة',
      specs: ['جودة عالية جداً', 'نقوش فريدة', 'لامع'],
      stock: 30,
      tags: ['فاخر', 'إيطالي', 'لامع']
    },
    {
      id: 4,
      name: 'ماكويا بييانكا الإيطالي',
      type: 'رخام',
      category: 'رخام',
      price: 380,
      image: productImages.marble,
      origin: 'إيطاليا',
      reviews: 156,
      new: true,
      featured: false,
      rating: 4.9,
      description: 'رخام إيطالي نقي أبيض مع عروق سوداء فريدة',
      specs: ['أبيض فاخر', 'عروق سوداء', 'متطاير'],
      stock: 25,
      tags: ['فاخر', 'إيطالي', 'أبيض']
    },

    // الجرانيت
    {
      id: 5,
      name: 'جالكسي أسود هندي',
      type: 'جرانيت',
      category: 'جرانيت',
      price: 280,
      oldPrice: 380,
      discount: 26,
      image: productImages.granite,
      origin: 'الهند',
      reviews: 243,
      featured: true,
      rating: 4.6,
      description: 'جرانيت هندي أسود بنقاط ذهبية براقة',
      specs: ['صلادة عالية جداً', 'مقاوم للخدش', 'سهل الصيانة'],
      stock: 200,
      tags: ['جرانيت', 'هندي', 'أسود']
    },
    {
      id: 6,
      name: 'جرانيت الأحمر البرازيلي',
      type: 'جرانيت',
      category: 'جرانيت',
      price: 340,
      image: productImages.granite,
      origin: 'البرازيل',
      reviews: 134,
      new: false,
      featured: false,
      rating: 4.4,
      description: 'جرانيت برازيلي أحمر مكثف جميل',
      specs: ['لون أحمر عميق', 'نقاط ذهبية', 'براق'],
      stock: 80,
      tags: ['جرانيت', 'برازيلي', 'أحمر']
    },
    {
      id: 7,
      name: 'جرانيت سعودي أسود',
      type: 'جرانيت',
      category: 'جرانيت',
      price: 220,
      image: productImages.granite,
      origin: 'السعودية',
      reviews: 145,
      new: false,
      featured: false,
      rating: 4.3,
      description: 'جرانيت سعودي محلي أسود قوي',
      specs: ['محلي', 'سعر منخفض', 'صلب جداً'],
      stock: 150,
      tags: ['جرانيت', 'سعودي', 'محلي']
    },

    // البورسلين
    {
      id: 8,
      name: 'بورسلين فاخر أبيض',
      type: 'بورسلين',
      category: 'بورسلين',
      price: 220,
      oldPrice: 320,
      discount: 31,
      image: productImages.porcelain,
      origin: 'إسبانيا',
      reviews: 89,
      featured: false,
      rating: 4.5,
      description: 'بورسلين إسباني نقي بتصميم حديث',
      specs: ['مقاوم للبقع', 'صديق للبيئة', 'عازل للحرارة'],
      stock: 200,
      tags: ['بورسلين', 'إسباني', 'أبيض']
    },
    {
      id: 9,
      name: 'بورسلين إسباني رمادي',
      type: 'بورسلين',
      category: 'بورسلين',
      price: 250,
      image: productImages.porcelain,
      origin: 'إسبانيا',
      reviews: 112,
      new: true,
      featured: true,
      rating: 4.7,
      description: 'بورسلين إسباني رمادي عصري',
      specs: ['تصميم عصري', 'مقاوم للرطوبة', 'سهل التنظيف'],
      stock: 180,
      tags: ['بورسلين', 'إسباني', 'رمادي']
    },

    // الترافرتينو
    {
      id: 10,
      name: 'ترافرتينو تركي بيج',
      type: 'ترافرتينو',
      category: 'ترافرتينو',
      price: 290,
      image: productImages.travertine,
      origin: 'تركيا',
      reviews: 134,
      new: true,
      featured: false,
      rating: 4.6,
      description: 'ترافرتينو تركي بألوان دافئة وملمس طبيعي',
      specs: ['ألوان دافئة طبيعية', 'مناسب للأرضيات', 'متين وطويل الأمد'],
      stock: 100,
      tags: ['ترافرتينو', 'تركي', 'بيج']
    },

    // الكوارتزيت
    {
      id: 11,
      name: 'كوارتزيت برازيلي برتقالي',
      type: 'كوارتزيت',
      category: 'كوارتزيت',
      price: 420,
      image: productImages.quartzite,
      origin: 'البرازيل',
      reviews: 76,
      featured: false,
      rating: 4.4,
      description: 'كوارتزيت برازيلي برتقالي فريد من نوعه',
      specs: ['لا يحتاج إلى معالجة', 'مقاوم للأحماض', 'جميل جداً'],
      stock: 60,
      tags: ['كوارتزيت', 'برازيلي', 'برتقالي']
    }
  ])

  // الفلترة والبحث
  const searchQuery = ref('')
  const selectedCategory = ref('الكل')
  const selectedOrigin = ref('الكل')
  const sortBy = ref('newest')

  // المنتجات المفلترة والمرتبة
  const filteredProducts = computed(() => {
    let result = allProducts.value

    // البحث
    if (searchQuery.value) {
      result = result.filter(p =>
        p.name.includes(searchQuery.value) ||
        p.type.includes(searchQuery.value) ||
        p.origin.includes(searchQuery.value) ||
        p.tags.some(tag => tag.includes(searchQuery.value))
      )
    }

    // الفئة
    if (selectedCategory.value !== 'الكل') {
      result = result.filter(p => p.category === selectedCategory.value)
    }

    // المصدر
    if (selectedOrigin.value !== 'الكل') {
      result = result.filter(p => p.origin === selectedOrigin.value)
    }

    // الترتيب
    switch (sortBy.value) {
      case 'newest':
        result = result.sort((a, b) => b.new - a.new)
        break
      case 'price-low':
        result = result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result = result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result = result.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews':
        result = result.sort((a, b) => b.reviews - a.reviews)
        break
    }

    return result
  })

  // المنتجات المميزة
  const featuredProducts = computed(() => {
    return allProducts.value.filter(p => p.featured)
  })

  // جميع الفئات
  const categories = computed(() => {
    return ['الكل', ...new Set(allProducts.value.map(p => p.category))]
  })

  // جميع المصادر
  const origins = computed(() => {
    return ['الكل', ...new Set(allProducts.value.map(p => p.origin))]
  })

  // البحث عن منتج برقم معرف
  const getProductById = (id) => {
    return allProducts.value.find(p => p.id === id)
  }

  // إحصائيات
  const stats = computed(() => ({
    totalProducts: allProducts.value.length,
    categories: new Set(allProducts.value.map(p => p.category)).size,
    origins: new Set(allProducts.value.map(p => p.origin)).size,
    averageRating: (
      allProducts.value.reduce((sum, p) => sum + p.rating, 0) /
      allProducts.value.length
    ).toFixed(1)
  }))

  return {
    // البيانات
    allProducts,
    filteredProducts,
    featuredProducts,
    categories,
    origins,
    stats,

    // الحالات
    searchQuery,
    selectedCategory,
    selectedOrigin,
    sortBy,

    // الدوال
    getProductById,
    resetFilters: () => {
      searchQuery.value = ''
      selectedCategory.value = 'الكل'
      selectedOrigin.value = 'الكل'
      sortBy.value = 'newest'
    }
  }
}

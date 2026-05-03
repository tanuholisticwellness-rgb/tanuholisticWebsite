// ============================================
// CENTRALIZED CONFIGURATION - Tanu Holistic Wellness
// All site-wide constants in one place
// ============================================

// WhatsApp Configuration
export const WHATSAPP_NUMBER = '8796377536'; // Without country code
export const WHATSAPP_COUNTRY_CODE = '91';
export const WHATSAPP_DISPLAY = '+91 87963 77536';

export const WHATSAPP_MESSAGES = {
  initial: 'Hi Tanu! I want to know more about your yoga programs.',
  consultation: 'Hi! I would like to book a free consultation call.',
  pcod: 'Hi! I am interested in your PCOD/PCOS yoga program.',
  backpain: 'Hi! I am interested in your Back Pain Cervical / Sciatica program.',
  pregnancy: 'Hi! I am interested in your Prenatal / Postnatal Pregnancy Yoga program.',
  arthritis: 'Hi! I am interested in your Arthritis Joint Pains Recovery Yoga program.',
  thyroid: 'Hi! I am interested in your Thyroid Balance & Recovery yoga program.',
  weightloss: 'Hi! I am interested in your Weight Loss & Holistic Wellness yoga program.',
  general: 'Hi! I want to join your yoga program. Can you help me?',
};

export const openWhatsApp = (messageType = 'general') => {
  const message = encodeURIComponent(WHATSAPP_MESSAGES[messageType] || WHATSAPP_MESSAGES.general);
  const url = `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, '_blank');
};

// Site Configuration
export const SITE_CONFIG = {
  name: 'Tanu Holistic Wellness',
  tagline: 'Balancing Hormones. Healing Naturally. Empowering Women.',
  description: 'Expert yoga therapy for women dealing with PCOD, thyroid, fertility challenges, pregnancy, joint pain, and more. Drug-free, 100% natural methods. 5+ years of dedicated experience.',
  url: 'https://tanuholisticwellness.com',
  email: 'tanuholisticwellness@gmail.com',
  phone: '+91 87963 77536',
  address: '1-607, Gali no 1, Shiv Mandir Block D, Tigri Extension, in front of Sai Mandir',
  mapsUrl: 'https://www.google.com/maps/dir//28.5090581,77.2439384/@28.5090581,77.2413635,17z/data=!4m6!1m5!3m4!2zMjjCsDMwJzMyLjYiTiA3N8KwMTQnMzguMiJF!8m2!3d28.5090581!4d77.2439384?hl=en&entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D',
};

// Contact Actions
export const openEmail = () => {
  const subject = encodeURIComponent('Inquiry about Yoga Programs');
  const body = encodeURIComponent('Hi Tanu, I would like to know more about your yoga programs.');
  window.open(`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`, '_blank');
};

export const openPhone = () => {
  window.open(`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`, '_blank');
};

export const openAddressOnMap = () => {
  window.open(SITE_CONFIG.mapsUrl, '_blank');
};

// Brand Identity
export const BRAND = {
  name: 'Tanu Holistic Wellness',
  instructor: 'Tanu',
  tagline: 'Balancing Hormones. Healing Naturally. Empowering Women.',
  mission: 'My mission is to hold a safe, nurturing space where every woman feels seen, supported, and empowered to heal naturally.',
  experienceStatement: 'With over 5 years of dedicated experience, I help women gently restore balance in their bodies - supporting PCOS, PCOD, thyroid health, and fertility through mindful, healing yoga practices.',
};

// Social Links
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/tanuholisticwellness?igsh=MXR3cjE0MzBraTA2MA==',
  facebook: 'https://www.facebook.com/people/Tanuholisticwellness/61576516617594/',
  youtube: 'https://www.youtube.com/@TanuholisticWellness',
  whatsapp: `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}`,
};

// Statistics
export const STATISTICS = {
  students: '5000+',
  yearsExperience: '5+',
  successRate: '98%',
  programs: '10+',
  cities: '50+',
  countries: '10+',
};

// USPs - Unique Selling Points
export const USPs = [
  { icon: 'leaf', title: 'Drug-Free Solutions', description: '0 Medicine' },
  { icon: 'nature', title: '100% Natural', description: 'Holistic Methods' },
  { icon: 'heart', title: '24/7 Care', description: 'Always Available' },
  { icon: 'sparkles', title: 'Ancient + Modern', description: 'Best of Both' },
];

// Certification Badges
export const CERTIFICATIONS = [
  { name: 'Bsc Msc in Biological sciences', description: 'Education', verified: false },
  { name: 'USA Alliance Certified', description: 'Yoga Therapist', verified: false },
  { name: 'PCOD/PCOS Specialist', description: 'Proven Results', verified: false },
  { name: 'Fertility Expert', description: 'Hormonal Balance', verified: false },
  { name: 'Healing Backpain Expert', description: 'Proven Results', verified: false },
  { name: '5+ Years', description: 'Experience', verified: true },
];

// Programs - Only 4 Specific Services
export const PROGRAMS = [
  {
    id: 'pcod',
    name: 'PCOD/PCOS Reversal',
    shortName: 'PCOD Program',
    description: 'Regulate your periods, balance hormones naturally',
    category: 'hormonal',
    icon: 'heart',
    color: 'coral',
    results: ['Regular periods', 'Balanced hormones', 'Weight management'],
    image: '/productImage/p1.jpeg',
  },
  {
    id: 'backpain',
    name: 'Back Pain Cervical / Sciatica',
    shortName: 'Back Pain Relief',
    description: 'Natural relief for cervical issues and sciatica pain',
    category: 'pain',
    icon: 'activity',
    color: 'sage',
    results: ['Back pain relief', 'Sciatica management', 'Better posture'],
    image: '/productImage/p2.jpeg',
  },
  {
    id: 'pregnancy',
    name: 'Prenatal / Postnatal Pregnancy Yoga',
    shortName: 'Pregnancy Yoga',
    description: 'Safe, gentle practice for pregnancy and postpartum recovery',
    category: 'pregnancy',
    icon: 'flower',
    color: 'blush',
    results: ['Healthier pregnancy', 'Easier labor', 'Faster recovery'],
    image: '/productImage/p3.jpeg',
  },
  {
    id: 'arthritis',
    name: 'Arthritis Joint Pains Recovery Yoga',
    shortName: 'Joint Pain Recovery',
    description: 'Relieve arthritis and joint pain through gentle yoga therapy',
    category: 'pain',
    icon: 'bone',
    color: 'lavender',
    results: ['Pain relief', 'Better mobility', 'Reduced stiffness'],
    image: '/productImage/p4.jpeg',
  },
  {
    id: 'thyroid',
    name: 'Thyroid Balance & Recovery',
    shortName: 'Thyroid Care',
    description: 'Restore thyroid health and energy with targeted yoga therapy',
    category: 'thyroid',
    icon: 'leaf',
    color: 'teal',
    results: ['Hormone balance', 'Boosted metabolism', 'Reduced fatigue'],
    image: '/productImage/p5.jpeg',
  },
  {
    id: 'weightloss',
    name: 'Weight Loss & Holistic Wellness',
    shortName: 'Weight Loss',
    description: 'Sustainable weight loss through yoga, mindful diet, and lifestyle changes',
    category: 'wellness',
    icon: 'sparkles',
    color: 'mint',
    results: ['Healthy weight loss', 'Improved energy', 'Better digestion'],
    image: '/productImage/p6.jpeg',
  },
];

// Program Filters
export const PROGRAM_FILTERS = [
  { id: 'all', name: 'All Programs' },
  { id: 'hormonal', name: 'PCOD/PCOS' },
  { id: 'thyroid', name: 'Thyroid' },
  { id: 'pain', name: 'Pain Relief' },
  { id: 'pregnancy', name: 'Pregnancy' },
  { id: 'wellness', name: 'Weight Loss' },
];

// Pricing Tiers - NEW PRICING PLANS
export const PRICING_TIERS = [
  {
    id: 'basic',
    name: 'BASIC',
    emoji: '🌿',
    subtitle: 'Your Yog Journey Starts Here',
    price: null,
    period: 'month',
    description: 'Perfect for beginners starting their holistic healing journey',
    includes: 'Everything in this plan:',
    features: [
      'Live Yog sessions (3 days/week)',
      'Days - Monday, Wednesday & Friday',
      '45 Minutes sessions',
      'Choose Your Comfortable Batch Time',
      'Morning Batch: 8:15 AM to 9:15 AM',
      'Evening Batch: 6:30 PM to 7:30 PM',
      'Certified expert guidance',
      'Strong focus on body alignment recovery',
      'After class discussion for recovery',
      'Class based doubts for yogic healings',
    ],
    notIncluded: [],
    cta: 'Join Now',
    popular: false,
  },
  {
    id: 'pro',
    name: 'PRO',
    emoji: '🌸',
    subtitle: 'Shape Your Results with Yog',
    price: null,
    period: 'month',
    description: 'For those ready for deeper healing and faster results',
    includes: 'Everything in Basic, plus:',
    features: [
      'Live Yog sessions (5 days/week)',
      'Duration- 45 Minutes',
      'Choose Your Comfortable Batch Time',
      'Morning Batch: 9:15 AM to 10:15 AM',
      'Evening Batch: 4:30 PM to 5:30 PM',
      'Certified expert guidance',
      'Strong focus on Alignments',
      'Yogic kriya and meditations',
      'Report based diets for each person',
      'Weekly progress tracking discussion',
      'Continuous WhatsApp support',
    ],
    notIncluded: [
      'Saturday Special Sessions on Cleansing Process',
      'Personalized diet guidance',
      'Advanced health & lifestyle guidance',
    ],
    cta: 'Enroll Today',
    popular: false,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    emoji: '✨',
    subtitle: 'Complete Lifestyle Transformation',
    price: null,
    period: 'month',
    description: 'Premium – Complete Lifestyle Transformation. Includes Everything!',
    includes: 'Full access to all basic, pro, premium services:',
    features: [
      'Live Yog sessions (5 days/week)',
      'Saturday Special Sessions on Cleansing Process',
      'Duration- 45 Minutes',
      'Choose Your Comfortable Batch Time',
      'Morning Batch: 7:15 AM to 8:15 AM',
      'Evening Batch: 5:30 PM to 6:30 PM',
      'Certified expert guidance',
      'Weekly progress tracking',
      'Continuous WhatsApp support',
      'Strong focus on body and mental health healing',
      'Breath-works and meditations',
      'Different types of Kriya',
      'Saturday Special Cleansing & Detoxification Session',
      'Personalized diet guidance – easy, sustainable, result-oriented',
      'Advanced health & lifestyle guidance',
      'Balance diet chart for day to day transformation',
    ],
    notIncluded: [],
    cta: 'Buy Now',
    popular: true,
  },
];

// FAQ Questions
export const FAQ_QUESTIONS = [
  {
    question: 'I have PCOD - will yoga really help me?',
    answer: 'Absolutely! Yoga has been shown to significantly improve PCOD symptoms. Specific poses help regulate hormones, reduce insulin resistance, manage stress (which worsens PCOD), and can help regulate your menstrual cycle. Many of our students have seen their periods return and symptoms improve within 3-6 months of consistent practice.',
  },
  {
    question: 'Can yoga help with back pain and sciatica?',
    answer: 'Yes! Our specialized back pain program targets cervical issues and sciatica through gentle yoga therapy. We focus on strengthening core muscles, improving posture, and releasing tension in specific areas. Most students experience significant pain relief within 2-4 months of consistent practice.',
  },
  {
    question: 'Is prenatal yoga safe during pregnancy?',
    answer: 'Absolutely! Our prenatal yoga program is designed for all trimesters with safe, gentle poses. We focus on breathing techniques, pelvic floor strength, and preparing your body for labor. Postpartum recovery exercises help heal your body after delivery. Always consult your doctor before starting any exercise program during pregnancy.',
  },
  {
    question: 'Can yoga help with arthritis and joint pain?',
    answer: 'Yes! Our arthritis program uses gentle joint mobility exercises and specific yoga poses designed to reduce pain and stiffness. The movements help lubricate joints, improve range of motion, and strengthen supporting muscles. Combined with anti-inflammatory guidance, many students experience significant relief within 3-6 months.',
  },
  {
    question: 'How long before I see results?',
    answer: 'Most students start feeling better within 2-4 weeks - more energy, better sleep, less anxiety. Physical changes like pain relief typically take 2-4 months. For PCOD and hormonal issues, it may take 3-6 months for lasting changes. Remember, healing is a journey, not a sprint.',
  },
  {
    question: 'Do I need any equipment for the classes?',
    answer: 'Not at all! You just need a comfortable mat or even a carpeted floor. Loose, comfortable clothing is best. We guide you through everything step by step. As you progress, you might want props like blocks or straps, but these are optional.',
  },
  {
    question: 'Are classes live or recorded?',
    answer: 'Yes! We offer both live and recorded sessions. Our Foundation and Advance plans include recorded sessions. The Elite plan includes Saturday special live sessions along with recordings.',
  },
  {
    question: 'What if I miss a session?',
    answer: 'No problem! All sessions are recorded and available for you to watch anytime. Our community support means you\'re never alone - you can ask questions anytime via WhatsApp.',
  },
  {
    question: 'Is there a money-back guarantee?',
    answer: 'Yes! We offer a 7-day money-back guarantee. If you\'re not satisfied within the first week, you get a full refund. We\'re confident in our program because we\'ve seen thousands of women transform their health.',
  },
  {
    question: 'Do you offer diet plans too?',
    answer: 'Yes! Nutrition is a crucial part of healing. All plans include a diet plan tailored to your condition. The Advance plan includes Ayurveda consultation for personalized nutrition guidance.',
  },
  {
    question: 'How is this different from YouTube yoga videos?',
    answer: 'Great question! Generic YouTube videos aren\'t designed for YOUR specific condition. Our programs are personalized - we consider your specific condition, symptoms, lifestyle, and goals. You get professional guidance, accountability, community support, and modifications for your unique body.',
  },
  {
    question: 'Can I switch programs if my needs change?',
    answer: 'Absolutely! Your health journey evolves. You can upgrade your plan at any time. If you started for back pain and later want to focus on pregnancy wellness, we\'ll adjust your program accordingly.',
  },
  {
    question: 'What makes your approach different?',
    answer: 'We use a drug-free, 100% natural approach that combines ancient yoga wisdom with modern understanding. With 5+ years of experience, we\'ve helped thousands of women achieve lasting results through holistic healing.',
  },
];

// Testimonial Categories
export const TESTIMONIAL_CATEGORIES = [
  { id: 'all', name: 'All Stories' },
  { id: 'pcod', name: 'PCOD/PCOS' },
  { id: 'backpain', name: 'Back Pain' },
  { id: 'pregnancy', name: 'Pregnancy' },
  { id: 'arthritis', name: 'Arthritis' },
];

// How It Works Steps
export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Choose Your Path',
    description: 'Select the program that matches your health goal - PCOS/PCOD, Back pain, Pregnancy, Arthritis.',
    icon: 'compass',
    image: '/howTo_Image/1.1.jpeg',
  },
  {
    number: '02',
    title: 'Free Consultation',
    description: 'Book a free 15-minute WhatsApp call. We understand your body, lifestyle, and goals.',
    icon: 'message',
    image: '/howTo_Image/2.1.jpeg',
  },
  {
    number: '03',
    title: 'Your Personalized Plan',
    description: 'Receive a yoga + diet + lifestyle plan tailored specifically for your body type.',
    icon: 'clipboard',
    image: '/howTo_Image/3.1.jpeg',
  },
  {
    number: '04',
    title: 'Transform & Thrive',
    description: 'Join live sessions, track progress, get support, and watch your body heal naturally.',
    icon: 'sparkles',
    image: '/howTo_Image/4.1.jpeg',
  },
];

// Problem Checklist Items
export const PROBLEM_CHECKLIST = [
  'Irregular or missing periods for months',
  'Sudden weight gain that won\'t go away',
  'Facial hair, acne, or severe hair loss',
  'Mood swings, anxiety, or constant exhaustion',
  'Chronic back pain or sciatica',
  'Neck pain and cervical issues',
  'Joint pain or arthritis stiffness',
  'Struggling with pregnancy discomfort',
  'Postpartum recovery challenges',
  'Feel like your body is betraying you',
];

// Service Highlights (for About section)
export const SERVICE_HIGHLIGHTS = [
  {
    title: 'PCOD & PCOS Specialist',
    subtitle: 'Holistic Yoga for Hormonal Balance',
    description: 'Comprehensive programs designed to reverse PCOD naturally',
  },
  {
    title: 'Back Pain & Sciatica Relief',
    subtitle: 'Targeted Pain Management',
    description: 'Specialized yoga therapy for cervical issues and sciatica pain',
  },
  {
    title: 'Pregnancy & Postpartum Care',
    subtitle: 'Gentle Support',
    description: 'Safe yoga practices for pregnancy and postpartum recovery',
  },
  {
    title: 'Arthritis & Joint Pain Recovery',
    subtitle: 'Natural Pain Relief',
    description: 'Gentle yoga therapy for arthritis and joint mobility',
  },
];

// Why Choose Us
export const WHY_CHOOSE_US = [
  { title: '5+ Years Experience', icon: 'star' },
  { title: '0 Medicine', subtitle: 'Drug-Free' },
  { title: '100% Natural', subtitle: 'Holistic Methods' },
  { title: '24/7 Care', subtitle: 'Always Available' },
];

// Transformation Stories Tagline
export const TRANSFORMATION_TAGLINE = 'Balancing Hormones. Reclaiming Life. Authentic results through holistic yoga therapy.';

export const products = [
  {
    id: 'slimfit-atta',
    name: 'Slimfit Atta',
    tagline: 'Support weight management and active lifestyle.',
    description: 'High fiber, digestive support, and satiety. Formulated for fitness-conscious consumers and people managing weight.',
    features: ['High fiber', 'Digestive support', 'Satiety'],
    idealFor: 'Fitness-conscious consumers and people managing weight',
    basePrice: 65, // Price for 1kg
    category: 'atta',
    shopCategory: 'wellness',
    image: '/images/slimfit.png',
    images: [
      '/images/slimfit/01_SlimFit_Front_Pack_HD.png',
      '/images/slimfit/02_SlimFit_Back_Label_HD.png',
      '/images/slimfit/03_Why_Choose_SlimFit_HD.png',
      '/images/slimfit/04_Grains_Used_HD.png',
      '/images/slimfit/05_Roti_Display_HD.png',
      '/images/slimfit/file_0000000040b072088eed8321c02353f9.png',
      '/images/slimfit/file_0000000080887208ae8c32c83cff5789.png'
    ],
    colorCode: '#2e5a27' // Greenish
  },
  {
    id: 'sugarcare-atta',
    name: 'Sugar Care Atta',
    tagline: 'Help support better blood sugar management.',
    description: 'Low GI inspired blend and balanced nutrition. Carefully created for diabetic and pre-diabetic consumers.',
    features: ['Low GI inspired blend', 'Balanced nutrition', 'Sugar management'],
    idealFor: 'Diabetic and pre-diabetic consumers',
    basePrice: 75,
    category: 'atta',
    shopCategory: 'wellness',
    image: '/images/sugarcare.png',
    images: [
      '/images/sugarcare/01_Front_Pack_UHD.png',
      '/images/sugarcare/02_Main_Benefits_UHD.png',
      '/images/sugarcare/03_Balanced_Life_UHD.png',
      '/images/sugarcare/04_Cooking_Instructions_UHD.png',
      '/images/sugarcare/05_Nutrition_Table_UHD.png',
      '/images/sugarcare/06_Comparison_Chart_UHD.png',
      '/images/sugarcare/07_Ingredients_UHD.png',
      '/images/sugarcare/08_Our_Promise_UHD.png'
    ],
    colorCode: '#4a2b6e' // Purple-ish
  },
  {
    id: 'heartcare-atta',
    name: 'Heartcare Atta',
    tagline: 'Promote heart-friendly nutrition.',
    description: 'Fiber-rich grains and healthy ingredients combined to promote cardiovascular wellness.',
    features: ['Fiber-rich grains', 'Healthy ingredients', 'Cholesterol management support'],
    idealFor: 'People focused on cardiovascular wellness',
    basePrice: 70,
    category: 'atta',
    shopCategory: 'wellness',
    image: '/images/heartcare.png',
    images: [
      '/images/heartcare/heartcare.png',
      '/images/heartcare/190079.png',
      '/images/heartcare/190085.png',
      '/images/heartcare/190101.png',
    ],
    colorCode: '#8b2b2b' // Reddish
  },
  // {
  //   id: 'premium-multigrain',
  //   name: 'Premium Multigrain Atta',
  //   tagline: 'Provide complete everyday nutrition.',
  //   description: 'A perfect multi-grain balance packed with vitamins, minerals, and fiber for the whole family.',
  //   features: ['Multi-grain balance', 'Vitamins & Minerals', 'High Fiber'],
  //   idealFor: 'Families seeking healthier daily atta',
  //   basePrice: 60,
  //   category: 'atta',
  //   shopCategory: 'everyday',
  //   image: '/images/multigrain.png',
  //   colorCode: '#8b5a2b' // Brownish
  // },
  // {
  //   id: 'musclegain-atta',
  //   name: 'Musclegain Atta',
  //   tagline: 'Support strength and muscle-focused diet goals.',
  //   description: 'Packed with higher protein and energy support. Ideal for gym-goers, athletes, and active individuals.',
  //   features: ['Higher protein', 'Energy support', 'Muscle recovery'],
  //   idealFor: 'Gym-goers, athletes, and active individuals',
  //   basePrice: 85,
  //   category: 'atta',
  //   shopCategory: 'specialty',
  //   image: '/images/musclegain.png',
  //   colorCode: '#3a3a3a' // Dark grey
  // },
  // {
  //   id: 'calcium-ragi-atta',
  //   name: 'Calcium+ Ragi Atta',
  //   tagline: 'Support bone strength and daily calcium intake.',
  //   description: 'Ragi-based calcium and mineral support specifically designed for children, women, and elderly consumers.',
  //   features: ['Ragi-based', 'High Calcium', 'Mineral support'],
  //   idealFor: 'Children, women, and elderly consumers',
  //   basePrice: 68,
  //   category: 'atta',
  //   shopCategory: 'specialty',
  //   image: '/images/calcium.png',
  //   colorCode: '#c29a63' // Beige/Sand
  // }
];

export const pricingTiers = {
  '500g': 0.55, // slightly more expensive per gram for smaller packs
  '1kg': 1,
  '2.5kg': 2.4, // slight discount
  '5kg': 4.6 // better discount
};

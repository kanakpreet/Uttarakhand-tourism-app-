// Mock data for tourist spots in Dehradun
const touristSpots = [
  {
    id: 1,
    name: "Robber's Cave",
    name_es: "Cueva de los Ladrones",
    name_np: "डाकूको गुफा",
    name_fr: "Grotte des Voleurs",
    name_mr: "डाकूंची लेणी",
    lat: 30.3222,
    lng: 78.0284,
    description: "A natural cave formation with a stream running through it",
    description_es: "Una formación natural de cueva con un arroyo que la atraviesa",
    description_np: "एउटा प्राकृतिक गुफा गठन जसमा एउटा धारा यसमार्फत बगिरहेको छ",
    description_fr: "Une formation naturelle de grotte avec un ruisseau qui la traverse",
    description_mr: "एका प्राकृतिक लेणी ज्यामध्ये एक नदी वाहते",
    crowdDensity: 85, // Percentage
    weather: "Sunny",
    category: "picnic_spots"
  },
  {
    id: 2,
    name: "Sahastradhara",
    name_es: "Sahastradhara",
    name_np: "सहस्त्रधारा",
    name_fr: "Sahastradhara",
    name_mr: "सहस्त्रधारा",
    lat: 30.3817,
    lng: 78.0535,
    description: "A sulphur spring with a waterfall",
    description_es: "Un manantial de azufre con una cascada",
    description_np: "एउटा जलप्रपातको साथ एउटा सल्फर झरना",
    description_fr: "Une source de soufre avec une cascade",
    description_mr: "एका धरणासहित एक सल्फर उगमस्थळ",
    crowdDensity: 65,
    weather: "Partly Cloudy",
    category: "picnic_spots"
  },
  {
    id: 3,
    name: "Tapkeshwar Temple",
    name_es: "Templo Tapkeshwar",
    name_np: "तप्केश्वर मन्दिर",
    name_fr: "Temple Tapkeshwar",
    name_mr: "तपकेश्वर मंदिर",
    lat: 30.3204,
    lng: 78.0503,
    description: "A Hindu temple dedicated to Lord Shiva",
    description_es: "Un templo hindú dedicado al Señor Shiva",
    description_np: "भगवान शिवको समर्पित एउटा हिन्दू मन्दिर",
    description_fr: "Un temple hindou dédié au Seigneur Shiva",
    description_mr: "भगवंत शिवाला समर्पित एक हिंदू मंदिर",
    crowdDensity: 75,
    weather: "Cloudy",
    category: "spiritual_places"
  },
  {
    id: 4,
    name: "Mindrolling Monastery",
    name_es: "Monasterio Mindrolling",
    name_np: "माइन्ड्रोलिङ्ग मठ",
    name_fr: "Monastère Mindrolling",
    name_mr: "माइंड्रोलिंग मठ",
    lat: 30.3667,
    lng: 78.0556,
    description: "One of the largest Buddhist monasteries in India",
    description_es: "Uno de los monasterios budistas más grandes de la India",
    description_np: "भारतका सबैभन्दा ठूलो बौद्ध मठहरू मध्ये एउटा",
    description_fr: "L'un des plus grands monastères bouddhiques d'Inde",
    description_mr: "भारतातील सर्वात मोठ्या बौद्ध मठांपैकी एक",
    crowdDensity: 45,
    weather: "Sunny",
    category: "spiritual_places"
  },
  {
    id: 5,
    name: "Forest Research Institute",
    name_es: "Instituto de Investigación Forestal",
    name_np: "वन अनुसन्धान संस्थान",
    name_fr: "Institut de Recherche Forestière",
    name_mr: "वनसंशोधन संस्था",
    lat: 30.3072,
    lng: 78.0401,
    description: "A premier institution in the field of forestry research",
    description_es: "Una institución principal en el campo de la investigación forestal",
    description_np: "वनस्पति अनुसन्धानको क्षेत्रमा एउटा प्रमुख संस्थान",
    description_fr: "Une institution de premier plan dans le domaine de la recherche forestière",
    description_mr: "वनसंशोधन क्षेत्रातील एक प्रमुख संस्था",
    crowdDensity: 30,
    weather: "Partly Cloudy",
    category: "picnic_spots"
  },
  {
    id: 6,
    name: "Paltan Bazaar",
    name_es: "Mercado Paltan",
    name_np: "पल्टन बजार",
    name_fr: "Marché Paltan",
    name_mr: "पलटन बाजार",
    lat: 30.3167,
    lng: 78.0333,
    description: "A popular market for shopping and street food",
    description_es: "Un mercado popular para comprar y comer comida callejera",
    description_np: "खरीदारी र सडक खाना खानको लागि एउटा लोकप्रिय बजार",
    description_fr: "Un marché populaire pour faire du shopping et manger des plats de rue",
    description_mr: "खरेदी आणि रस्त्याच्या अन्नासाठी एक लोकप्रिय बाजार",
    crowdDensity: 90,
    weather: "Sunny",
    category: "shopping"
  },
  // New food joints
  {
    id: 7,
    name: "Kalsang Friend's Corner",
    name_es: "Esquina de Amigos de Kalsang",
    name_np: "कालसाङ फ्रेन्ड्स कर्नर",
    name_fr: "Coin des Amis de Kalsang",
    name_mr: "कालसंग फ्रेंड्स कॉर्नर",
    lat: 30.3256,
    lng: 78.0345,
    description: "Famous for momos and Tibetan cuisine",
    description_es: "Famoso por momos y cocina tibetana",
    description_np: "मोमो र तिब्बती खानाको लागि प्रसिद्ध",
    description_fr: "Célèbre pour les momos et la cuisine tibétaine",
    description_mr: "मोमोज आणि तिबेटी कुसिनीसाठी प्रसिद्ध",
    crowdDensity: 70,
    weather: "Sunny",
    category: "food"
  },
  {
    id: 8,
    name: "Surya Restaurant",
    name_es: "Restaurante Surya",
    name_np: "सूर्य रेस्टुरेन्ट",
    name_fr: "Restaurant Surya",
    name_mr: "सूर्य रेस्टॉरंट",
    lat: 30.3189,
    lng: 78.0298,
    description: "Popular for North Indian and Chinese dishes",
    description_es: "Popular por platos indios del norte y chinos",
    description_np: "उत्तरी भारतीय र चिनियाँ डिसहरूको लागि लोकप्रिय",
    description_fr: "Populaire pour les plats nord-indiens et chinois",
    description_mr: "उत्तर भारतीय आणि चैनीज डिशेससाठी लोकप्रिय",
    crowdDensity: 75,
    weather: "Partly Cloudy",
    category: "food"
  },
  {
    id: 9,
    name: "Chai Wala",
    name_es: "Chai Wala",
    name_np: "चाइ वाला",
    name_fr: "Chai Wala",
    name_mr: "चहा वाला",
    lat: 30.3123,
    lng: 78.0312,
    description: "Famous for street chai and snacks",
    description_es: "Famoso por chai callejero y bocadillos",
    description_np: "सडक चाइ र स्न्याक्सको लागि प्रसिद्ध",
    description_fr: "Célèbre pour le chai de rue et les collations",
    description_mr: "स्ट्रीट चहा आणि स्नॅक्ससाठी प्रसिद्ध",
    crowdDensity: 80,
    weather: "Sunny",
    category: "food"
  },
  {
    id: 10,
    name: "Baked n Fried",
    name_es: "Horneado y Frito",
    name_np: "बेक्ड एण्ड फ्राइड",
    name_fr: "Cuit et Frit",
    name_mr: "बेक्ड अँड फ्राईड",
    lat: 30.3145,
    lng: 78.0367,
    description: "Popular bakery and fast food joint",
    description_es: "Panadería popular y establecimiento de comida rápida",
    description_np: "लोकप्रिय बेकरी र फास्ट फुड जोइन्ट",
    description_fr: "Boulangerie populaire et point de restauration rapide",
    description_mr: "लोकप्रिय बेकरी आणि फास्ट फूड जॉईंट",
    crowdDensity: 65,
    weather: "Cloudy",
    category: "food"
  }
];

// Function to get tourist spots with crowd density information
export const getTouristSpots = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(touristSpots);
    }, 500);
  });
};

// Function to simulate getting weather data
export const getWeatherData = (lat, lng) => {
  // In a real app, this would call a weather API
  const mockWeather = {
    temperature: Math.floor(Math.random() * 15) + 15, // Between 15-30°C
    condition: ['Sunny', 'Partly Cloudy', 'Cloudy'][Math.floor(Math.random() * 3)],
    humidity: Math.floor(Math.random() * 40) + 40, // Between 40-80%
    windSpeed: Math.floor(Math.random() * 15) + 5 // Between 5-20 km/h
  };
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockWeather);
    }, 300);
  });
};

// Function to submit feedback
export const submitFeedback = (feedback) => {
  console.log('Feedback submitted:', feedback);
  // In a real app, this would send the feedback to a backend service
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) { // 80% success rate
        resolve({ success: true, message: 'Feedback submitted successfully' });
      } else {
        reject(new Error('Failed to submit feedback'));
      }
    }, 1000);
  });
};

// Function to get crowd density level
export const getCrowdDensityLevel = (density) => {
  if (density >= 80) return 'very_busy';
  if (density >= 60) return 'busy';
  if (density >= 40) return 'moderate';
  return 'quiet';
};

// Function to simulate AI chatbot response
export const getAIResponse = (message) => {
  const responses = [
    "Dehradun is known for its beautiful landscapes and educational institutions.",
    "The best time to visit Dehradun is during spring (March to April) and autumn (October to November).",
    "Don't miss trying the local Kandalee saffron and basmati rice.",
    "Robber's Cave is a natural cave formation with a stream running through it.",
    "Sahastradhara is famous for its sulphur spring and musical fountain.",
    "For food lovers, Kalsang Friend's Corner is famous for momos.",
    "Tapkeshwar Temple is a sacred Hindu temple dedicated to Lord Shiva.",
    "Mindrolling Monastery is one of the largest Buddhist monasteries in India.",
    "Paltan Bazaar is a great place for shopping and street food.",
    "The Forest Research Institute is a premier institution in forestry research."
  ];
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      resolve(randomResponse);
    }, 1000);
  });
};
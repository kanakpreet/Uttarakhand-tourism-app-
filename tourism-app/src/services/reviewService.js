// Mock data for user reviews and feedback
const reviews = [
  {
    id: 1,
    userName: "Traveler123",
    rating: 5,
    comment: "Absolutely loved the experience at Robber's Cave! The natural beauty is breathtaking.",
    date: "2025-10-15"
  },
  {
    id: 2,
    userName: "AdventureSeeker",
    rating: 4,
    comment: "Sahastradhara was amazing. The musical fountain show in the evening was a delight.",
    date: "2025-10-20"
  },
  {
    id: 3,
    userName: "NatureLover",
    rating: 5,
    comment: "Mindrolling Monastery is a peaceful place with beautiful architecture. A must-visit!",
    date: "2025-10-22"
  },
  {
    id: 4,
    userName: "FoodieExplorer",
    rating: 4,
    comment: "Kalsang Friend's Corner has the best momos in town. Great Tibetan cuisine!",
    date: "2025-10-25"
  },
  {
    id: 5,
    userName: "CultureEnthusiast",
    rating: 5,
    comment: "Tapkeshwar Temple is spiritually significant and architecturally impressive.",
    date: "2025-10-28"
  },
  {
    id: 6,
    userName: "LocalGuide",
    rating: 4,
    comment: "Paltan Bazaar offers great shopping options and local street food. Very vibrant!",
    date: "2025-11-01"
  },
  {
    id: 7,
    userName: "PhotographerPro",
    rating: 5,
    comment: "Forest Research Institute has beautiful gardens and colonial architecture. Perfect for photography.",
    date: "2025-11-03"
  },
  {
    id: 8,
    userName: "FamilyTraveler",
    rating: 4,
    comment: "Great experience overall. The city is clean and the locals are friendly.",
    date: "2025-11-05"
  }
];

// Function to get all reviews
export const getReviews = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(reviews);
    }, 500);
  });
};

// Function to add a new review
export const addReview = (review) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newReview = {
        id: reviews.length + 1,
        ...review,
        date: new Date().toISOString().split('T')[0]
      };
      reviews.unshift(newReview); // Add to the beginning of the array
      resolve(newReview);
    }, 500);
  });
};
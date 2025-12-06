

export const products = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    description:
      "Juicy beef patty with melted cheddar cheese, fresh lettuce, tomatoes, pickles, and our special sauce on a toasted brioche bun.",
    price: 8.99,
    originalPrice: 10.99,
    // This product already has 3 images
    images: [
      "/images/burger-1.jpg",
      "/images/burger12.jpg",
      "/images/burger13.jpg",
    ],
    category: "Burgers",
    brand: "Grill House",
    rating: 4.8,
    reviews: 234,
    isPopular: true,
    hasOffer: true,
    variants: [
      { name: "Single", price: 8.99 },
      { name: "Double", price: 12.99 },
      { name: "Triple", price: 15.99 },
    ],
  },
  {
    id: 2,
    name: "Margherita Pizza",
    description:
      "Traditional Italian pizza with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil on a crispy thin crust.",
    price: 14.99,
    // still using single image — normalization below will convert this to images[0]
    images: [
      "/images/pizza-1.jpg",
      "/images/pizza12.jpg",
      "/images/pizza13.jpg",
    ],
    category: "Pizza",
    brand: "Pizza Palace",
    rating: 4.9,
    reviews: 456,
    isPopular: true,
    isTrending: true,
    variants: [
      { name: 'Small (10")', price: 14.99 },
      { name: 'Medium (12")', price: 18.99 },
      { name: 'Large (14")', price: 22.99 },
    ],
  },
  {
    id: 3,
    name: "Crispy Fried Chicken",
    description:
      "Golden crispy fried chicken pieces marinated in our secret blend of 11 herbs and spices, served with coleslaw and fries.",
    price: 11.99,
    originalPrice: 14.99,
    images: [
      "/images/chicken-1.jpg",
      "/images/chicken12.jpg",
      "/images/chicken13.jpg",
    ],
    category: "Chicken",
    brand: "Crispy Bites",
    rating: 4.7,
    reviews: 189,
    isTrending: true,
    hasOffer: true,
    variants: [
      { name: "3 Pieces", price: 11.99 },
      { name: "6 Pieces", price: 19.99 },
      { name: "12 Pieces", price: 34.99 },
    ],
  },
  {
    id: 4,
    name: "Loaded Nachos",
    description:
      "Crispy tortilla chips loaded with seasoned beef, cheese sauce, jalapeños, sour cream, guacamole, and fresh pico de gallo.",
    price: 9.99,
    images: [
      "/images/nachos-1.jpg",
      "/images/nachos12.jpg",
      "/images/nachos13.jpg",
    ],
    category: "Snacks",
    brand: "Taco Town",
    rating: 4.6,
    reviews: 145,
    isPopular: true,
    variants: [
      { name: "Regular", price: 9.99 },
      { name: "Large", price: 14.99 },
    ],
  },
  {
    id: 5,
    name: "BBQ Bacon Burger",
    description:
      "Smoky BBQ sauce, crispy bacon, caramelized onions, and pepper jack cheese on a juicy beef patty.",
    price: 10.99,
    images: [
      "/images/burger-2.jpg",
      "/images/burger22.jpg",
      "/images/burger23.jpg",
      
    ],
    category: "Burgers",
    brand: "Grill House",
    rating: 4.8,
    reviews: 312,
    isTrending: true,
    variants: [
      { name: "Single", price: 10.99 },
      { name: "Double", price: 14.99 },
    ],
  },
  {
    id: 6,
    name: "Pepperoni Pizza",
    description:
      "Classic pepperoni pizza with generous toppings, mozzarella cheese, and our signature tomato sauce.",
    price: 15.99,
    originalPrice: 18.99,
    images: [
      "/images/pizza-2.jpg",
      "/images/pizza22.jpg",
      "/images/pizza23.jpg",

    ],
    category: "Pizza",
    brand: "Pizza Palace",
    rating: 4.7,
    reviews: 278,
    hasOffer: true,
    variants: [
      { name: 'Small (10")', price: 15.99 },
      { name: 'Medium (12")', price: 19.99 },
      { name: 'Large (14")', price: 24.99 },
    ],
  },
  {
    id: 7,
    name: "Spicy Wings",
    description:
      "Crispy chicken wings tossed in our fiery buffalo sauce, served with blue cheese dip and celery sticks.",
    price: 12.99,
    images:[
       "/images/wings-1.jpg",
       "/images/wings12.jpg",
       "/images/wings13.jpg",

    ],
    category: "Chicken",
    brand: "Crispy Bites",
    rating: 4.5,
    reviews: 167,
    isPopular: true,
    variants: [
      { name: "6 Pieces", price: 12.99 },
      { name: "12 Pieces", price: 22.99 },
      { name: "24 Pieces", price: 39.99 },
    ],
  },
  {
    id: 8,
    name: "French Fries",
    description:
      "Golden crispy fries seasoned with our special blend, served with ketchup and mayo.",
    price: 4.99,
    images: [
      "/images/fries-1.jpg",
      "/images/fries12.jpg",
      "/images/fries13.jpg",

    ],
    category: "Sides",
    brand: "Grill House",
    rating: 4.4,
    reviews: 523,
    variants: [
      { name: "Regular", price: 4.99 },
      { name: "Large", price: 6.99 },
    ],
  },
  {
    id: 9,
    name: "Beef Tacos",
    description:
      "Three soft corn tortillas filled with seasoned ground beef, fresh salsa, cheese, lettuce, and sour cream.",
    price: 9.99,
    images: [
      "/images/tacos-1.jpg",
      "/images/tacos12.jpg",
      "/images/tacos13.jpg",
    ],
    category: "Mexican",
    brand: "Taco Town",
    rating: 4.6,
    reviews: 201,
    isTrending: true,
    variants: [
      { name: "3 Tacos", price: 9.99 },
      { name: "6 Tacos", price: 17.99 },
    ],
  },
  {
    id: 10,
    name: "Chocolate Shake",
    description:
      "Rich and creamy chocolate milkshake made with premium ice cream and chocolate syrup, topped with whipped cream.",
    price: 5.99,
    images: [
      "/images/shake-1.jpg",
      "/images/shake12.jpg",
      "/images/shake13.jpg",

    ],
    category: "Drinks",
    brand: "Sweet Treats",
    rating: 4.8,
    reviews: 389,
    isPopular: true,
    variants: [
      { name: "Regular", price: 5.99 },
      { name: "Large", price: 7.99 },
    ],
  },
  {
    id: 11,
    name: "Veggie Burger",
    description:
      "Plant-based patty with avocado, sprouts, tomato, and herb aioli on a whole grain bun.",
    price: 9.99,
    images: [
      "/images/burger-3.jpg",
      "/images/burger32.jpg",
      "/images/burger33.jpg",

    ],
    category: "Burgers",
    brand: "Green Eats",
    rating: 4.5,
    reviews: 156,
    variants: [
      { name: "Single", price: 9.99 },
      { name: "Double", price: 13.99 },
    ],
  },
  {
    id: 12,
    name: "Hawaiian Pizza",
    description:
      "Sweet pineapple chunks, savory ham, and mozzarella cheese on our signature tomato base.",
    price: 16.99,
    images: [
      "/images/pizza-3.jpg",
      "/images/pizza332.jpg",
      "/images/pizza333.jpg",

    ],
    category: "Pizza",
    brand: "Pizza Palace",
    rating: 4.3,
    reviews: 198,
    variants: [
      { name: 'Small (10")', price: 16.99 },
      { name: 'Medium (12")', price: 20.99 },
      { name: 'Large (14")', price: 25.99 },
    ],
  },
];

export const categories = [
  "All",
  "Burgers",
  "Pizza",
  "Chicken",
  "Mexican",
  "Snacks",
  "Sides",
  "Drinks",
];

export const brands = [
  "All",
  "Grill House",
  "Pizza Palace",
  "Crispy Bites",
  "Taco Town",
  "Sweet Treats",
  "Green Eats",
];

export const testimonials = [
  { id: 1, name: "Sarah Johnson", avatar: "SJ", rating: 5, text: "The best burgers in town! Fast delivery and always fresh. I'm a regular customer now." },
  { id: 2, name: "Mike Chen", avatar: "MC", rating: 5, text: "Amazing pizza! The crust is perfectly crispy and toppings are always generous. Highly recommended!" },
  { id: 3, name: "Emily Davis", avatar: "ED", rating: 4, text: "Great variety and reasonable prices. The app is easy to use and orders arrive on time." },
  { id: 4, name: "James Wilson", avatar: "JW", rating: 5, text: "Their fried chicken is incredible! Crispy on the outside, juicy on the inside. Perfect every time." },
];

export const blogPosts = [
  { id: 1, title: "The Secret to the Perfect Burger", excerpt: "Discover what makes our burgers the talk of the town and learn some tips to recreate the magic at home.", image: "/images/blog-burger.jpg", date: "Dec 1, 2024", category: "Recipes" },
  { id: 2, title: "Pizza: A Journey Through Italy", excerpt: "Explore the rich history of pizza and how we bring authentic Italian flavors to your doorstep.", image: "/images/blog-pizza.jpg", date: "Nov 28, 2024", category: "Stories" },
  { id: 3, title: "Healthy Fast Food Options", excerpt: "Yes, fast food can be healthy! Check out our nutritious menu items that don't compromise on taste.", image: "/images/blog-healthy.jpg", date: "Nov 25, 2024", category: "Health" },
];

// ✅ NORMALIZATION — always provide images[]
export const normalizedProducts = products.map((p) => ({
  ...p,
  images: Array.isArray(p.images) && p.images.length
    ? p.images
    : (p.image ? [p.image] : []),
}));

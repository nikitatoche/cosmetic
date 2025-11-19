// Image Imports (paths fixed to match actual files in /src/assets)
import { Img1, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9, Img10 } from "../assets";

// Cosmetic Product Configuration
const COSMETIC_CONFIG = [
  {
    id: 1,
    name: "Lipstick",
    description:
      "A must-have beauty product used for every makeover. Perfect for weddings and festive occasions.",
    rentalPrice: "₹850/month",
    price: 850,
    rating: 4.8,
    category: "all",
    imageUrl: [Img1, Img3],
  },
  {
    id: 2,
    name: "Foundation",
    description:
      "Used as a base before makeup to create a smooth and even skin tone.",
    rentalPrice: "₹1200/month",
    price: 1200,
    rating: 4.6,
    category: "all",
    imageUrl: [Img2, Img4],
  },
  {
    id: 3,
    name: "Kajal",
    description: "Enhances and defines the eyes for a bold look.",
    rentalPrice: "₹1500/month",
    price: 1500,
    rating: 4.7,
    category: "casual",
    imageUrl: [Img3, Img6],
  },
  {
    id: 4,
    name: "Mascara",
    description: "Adds volume and definition to eyelashes.",
    rentalPrice: "₹400/month",
    price: 400,
    rating: 4.4,
    category: "casual",
    imageUrl: [Img4, Img1],
  },
  {
    id: 5,
    name: "Lip Balm",
    description: "Nourishes, moisturizes, and softens lips.",
    rentalPrice: "₹1000/month",
    price: 1000,
    rating: 4.9,
    category: "casual",
    imageUrl: [Img5, Img2],
  },
  {
    id: 6,
    name: "Eyeshadow Palette",
    description: "A collection of shades for eye makeup looks.",
    rentalPrice: "₹250/month",
    price: 250,
    rating: 4.3,
    category: "casual",
    imageUrl: [Img6, Img3],
  },
  {
    id: 7,
    name: "Concealer",
    description: "Covers blemishes, dark spots, and uneven skin tone.",
    rentalPrice: "₹1800/month",
    price: 1800,
    rating: 4.5,
    category: "evening",
    imageUrl: [Img7, Img5],
  },
  {
    id: 8,
    name: "Blush",
    description: "Adds a soft flush of color to enhance cheeks.",
    rentalPrice: "₹300/month",
    price: 300,
    rating: 4.2,
    category: "casual",
    imageUrl: [Img6, Img3, Img4],
  },
  {
    id: 9,
    name: "Compact Powder",
    description: "Helps set makeup and control shine.",
    rentalPrice: "₹900/month",
    price: 900,
    rating: 4.5,
    category: "casual",
    imageUrl: [Img3, Img5, Img6],
  },
  {
    id: 10,
    name: "Nail Paint",
    description: "Popular among teenagers and women for stylish nails.",
    rentalPrice: "₹350/month",
    price: 350,
    rating: 4.4,
    category: "casual",
    imageUrl: [Img4, Img6, Img1],
  },
];

// Export both named and default for flexibility
export { COSMETIC_CONFIG };
export default COSMETIC_CONFIG;

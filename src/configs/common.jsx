import { HandCoins, Armchair, MapPin, Headset, Truck } from "lucide-react";

const FEATURES_CONFIG = [
  {
    title: "Low Prices",
    description:
      "We offer competitive and affordable pricing on all cosmetic rental products.",
    icon: <HandCoins className="h-[40px] w-[40px] text-green-500" />,
  },
  {
    title: "Wide Selection",
    description:
      "Our collection includes a diverse range of cosmetics suitable for every occasion.",
    icon: <Armchair className="h-[40px] w-[40px] text-red-500" />,
  },
  {
    title: "Quality Assurance",
    description:
      "We ensure top-notch quality by partnering with trusted and premium cosmetic suppliers.",
    icon: <MapPin className="h-[40px] w-[40px] text-yellow-500" />,
  },
  {
    title: "24/7 Support",
    description:
      "Our active support team is available round-the-clock to help with orders or inquiries.",
    icon: <Headset className="h-[40px] w-[40px] text-blue-500" />,
  },
  {
    title: "Fast Delivery",
    description:
      "Experience quick, reliable delivery with guaranteed safe packaging for all cosmetic items.",
    icon: <Truck className="h-[40px] w-[40px] text-orange-400" />,
  },
];

const REVIEW_CONFIG = [
  {
    name: "Alice Johnson",
    review:
      "Amazing cosmetic rental service! The products were premium, clean, and very affordable.",
    rating: 4.5,
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "John Doe",
    review:
      "The cosmetic products I rented were of excellent quality. I highly recommend this service!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=4",
  },
  {
    name: "Jane Smith",
    review:
      "Great experience! Fast delivery, quality products, and helpful customer support.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=8",
  },
];

export { FEATURES_CONFIG, REVIEW_CONFIG };

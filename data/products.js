import image1 from "./prodImg/image_1.jpg";
import image2 from "./prodImg/image_2.jpg";
import image3 from "./prodImg/image_3.jpg";
import image4 from "./prodImg/image_4.jpg";
import image5 from "./prodImg/image_5.jpg";
import image6 from "./prodImg/image_6.jpg";
import image7 from "./prodImg/image_7.jpg";
import image8 from "./prodImg/image_8.jpg";
import image9 from "./prodImg/image_9.jpg";
import image10 from "./prodImg/image_10.jpg";
import image11 from "./prodImg/image_11.jpg";
import image12 from "./prodImg/image_12.jpg";
import image13 from "./prodImg/image_13.jpg";
import image14 from "./prodImg/image_14.jpg";
import image15 from "./prodImg/image_15.jpg";
import image16 from "./prodImg/image_16.jpg";
import image17 from "./prodImg/image_17.jpg";
import image18 from "./prodImg/image_18.jpg";
import image19 from "./prodImg/image_19.jpg";
import image20 from "./prodImg/image_20.jpg";

const products = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    category: "beauty",
    price: 9.99,
    image: image1,
    brand: "Essence",
    sku: "BEA-ESS-ESS-001",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 15.14,
      height: 13.08,
      depth: 22.99,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    category: "beauty",
    price: 19.99,
    image: image2,

    brand: "Glamour Beauty",
    sku: "BEA-GLA-EYE-002",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 9.26,
      height: 22.47,
      depth: 27.67,
    },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2 weeks",
    availabilityStatus: "In Stock",
  },
  {
    id: 3,
    title: "Powder Canister",
    category: "beauty",
    price: 14.99,
    image: image3,
    brand: "Velvet Touch",
    sku: "BEA-VEL-POW-003",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 29.27,
      height: 27.93,
      depth: 20.59,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 4,
    title: "Red Lipstick",
    category: "beauty",
    price: 12.99,
    image: image4,
    brand: "Chic Cosmetics",
    sku: "BEA-CHI-LIP-004",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 18.11,
      height: 28.38,
      depth: 22.17,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 5,
    title: "Red Nail Polish",
    category: "beauty",
    price: 8.99,
    image: image5,
    brand: "Nail Couture",
    sku: "BEA-NAI-NAI-005",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 21.63,
      height: 16.48,
      depth: 29.84,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 6,
    title: "Calvin Klein CK One",
    category: "fragrances",
    price: 49.99,
    image: image6,
    brand: "Calvin Klein",
    sku: "FRA-CAL-CAL-006",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 29.36,
      height: 27.76,
      depth: 20.72,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 7,
    title: "Chanel Coco Noir Eau De",
    category: "fragrances",
    price: 129.99,
    image: image7,
    brand: "Chanel",
    sku: "FRA-CHA-CHA-007",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 24.5,
      height: 25.7,
      depth: 25.98,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 8,
    title: "Dior J'adore",
    category: "fragrances",
    price: 89.99,
    image: image8,
    brand: "Dior",
    sku: "FRA-DIO-DIO-008",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 27.67,
      height: 28.28,
      depth: 11.83,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 9,
    title: "Dolce Shine Eau de",
    category: "fragrances",
    price: 69.99,
    image: image9,
    brand: "Dolce & Gabbana",
    sku: "FRA-DOL-DOL-009",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 27.28,
      height: 29.88,
      depth: 18.3,
    },
    availabilityStatus: "Low Stock",
  },
  {
    id: 10,
    title: "Gucci Bloom Eau de",

    category: "fragrances",
    price: 79.99,
    image: image10,
    brand: "Gucci",
    sku: "FRA-GUC-GUC-010",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 20.92,
      height: 21.68,
      depth: 11.2,
    },

    availabilityStatus: "In Stock",
  },
  {
    id: 11,
    title: "Annibale Colombo Bed",

    category: "furniture",
    price: 1899.99,
    image: image11,
    brand: "Annibale Colombo",
    sku: "FUR-ANN-ANN-011",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 28.16,
      height: 25.36,
      depth: 17.28,
    },

    availabilityStatus: "In Stock",
  },
  {
    id: 12,
    title: "Annibale Colombo Sofa",
    category: "furniture",
    price: 2499.99,
    image: image12,
    brand: "Annibale Colombo",
    sku: "FUR-ANN-ANN-012",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 12.75,
      height: 20.55,
      depth: 19.06,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 13,
    title: "Bedside Table African Cherry",
    category: "furniture",
    price: 299.99,
    image: image13,
    brand: "Furniture Co.",
    sku: "FUR-FUR-BED-013",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 13.47,
      height: 24.99,
      depth: 27.35,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 14,
    title: "Knoll Saarinen Executive Conference Chair",
    category: "furniture",
    price: 499.99,
    image: image14,
    brand: "Knoll",
    sku: "FUR-KNO-KNO-014",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 13.81,
      height: 7.5,
      depth: 5.62,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 15,
    title: "Wooden Bathroom Sink With Mirror",
    category: "furniture",
    price: 799.99,
    image: image15,

    brand: "Bath Trends",
    sku: "FUR-BAT-WOO-015",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 7.98,
      height: 8.88,
      depth: 28.46,
    },

    availabilityStatus: "Low Stock",
  },
  {
    id: 16,
    title: "Apple",

    category: "groceries",
    price: 1.99,
    image: image16,
    sku: "GRO-BRD-APP-016",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 13.66,
      height: 11.01,
      depth: 9.73,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 17,
    title: "Beef Steak",
    category: "groceries",
    price: 12.99,
    image: image17,
    sku: "GRO-BRD-BEE-017",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 18.9,
      height: 5.77,
      depth: 18.57,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 18,
    title: "Cat Food",
    category: "groceries",
    price: 8.99,
    image: image18,
    sku: "GRO-BRD-FOO-018",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 18.08,
      height: 9.26,
      depth: 21.86,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 19,
    title: "Chicken Meat",
    category: "groceries",
    price: 9.99,
    image: image19,
    sku: "GRO-BRD-CHI-019",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 11.03,
      height: 22.11,
      depth: 16.01,
    },
    availabilityStatus: "In Stock",
  },
  {
    id: 20,
    title: "Cooking Oil",
    category: "groceries",
    price: 4.99,
    image: image20,
    sku: "GRO-BRD-COO-020",
    "Add to cart": "Add to cart",
    dimensions: {
      width: 19.95,
      height: 27.54,
      depth: 24.86,
    },
    availabilityStatus: "In Stock",
  },
];

export default products;

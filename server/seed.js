import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
    {
    id: 1,
    name: "Amul Taaza Milk",
    price: 56,
    unit: "1 L",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRFjKpQdA8xDBQ7twInzPEB_9YUFBL91t8zZbecbg7BuBb-zS9kz3eWdRTjj9DgNw66XWvHVRO1LjaCn_ME8F4P5awETC_5gzQ8Wc1fh8wqAL94-KzYptQGyA",
    category: "Dairy",
  },
  {
    id: 2,
    name: "Banana",
    price: 49,
    unit: "1 dozen",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQCD8QUAxXgKqjWJkOZNDa3p5J70YogAptoqDfu8L2JSRJlnWxMl-wS9WXbA9o5XyA56Dr63Tvyzb0IT9xMSScQH6kl8368fg",
    category: "Fruits & Veg",
  },
  {
    id: 3,
    name: "Lays Classic Salted",
    price: 20,
    unit: "52 g",
    image: "https://m.media-amazon.com/images/I/71axGdrNHoL.jpg",
    category: "Snacks",
  },
  {
    id: 4,
    name: "Britannia Bread",
    price: 45,
    unit: "400 g",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQkiwZCbClISiYRbScbitTpEhiJmkbcDbPpH_PDkkbYtbKVUB6f434UwYH_au8pNxe_Z8nasfHdFU91ccPPoGrs10zplbN2RoRyRPhop7TN73YW3ythOf-ZSQ_3jA&usqp=CAc",
    category: "Bakery",
  },
  {
    id: 5,
    name: "Tomato Hybrid",
    price: 28,
    unit: "500 g",
    image: "https://services.kpnfresh.com/media/v1/products/images/c1a6fab1-63b2-47b2-ab3d-f4b53248939c/tomato-hybrid.webp?c_type=C1",
    category: "Fruits & Veg",
  },
  {
    id: 6,
    name: "Dettol Handwash",
    price: 99,
    unit: "200 ml",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB16wZfwRC3n0gcytxAeXg-YhrcOjZwmO3nHg9uAEmFA&s=10",
    category: "Personal Care",
  },
  {
    id: 7,
    name: "Maggi 2-Minute Noodles",
    price: 14,
    unit: "70 g",
    image: "https://5.imimg.com/data5/SELLER/Default/2023/11/363459181/WU/HF/DP/158100183/maggi-1.jpg",
    category: "Snacks",
  },
  {
    id: 8,
    name: "Fortune Sunflower Oil",
    price: 145,
    unit: "1 L",
    image: "https://cdn.grofers.com/da/cms-assets/cms/product/61c67eb1-3f1b-423c-bc55-6b7fba83a5c9.jpg",
    category: "Grocery",
  },
  {
    id: 9,
    name: "Colgate Toothpaste",
    price: 85,
    unit: "150 g",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf8VF-ba5piDj8BMLxb6TczCyilf7T2wr9F7Q_l1x84WLWm1qrWXEsfL9A&s=10",
    category: "Personal Care" 
  }
  
  
  
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Product.deleteMany(); // Clear old data
    await Product.insertMany(products);

    console.log("Products seeded successfully!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();
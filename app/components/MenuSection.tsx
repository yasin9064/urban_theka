"use client";

import { useState } from "react";
import { Coffee, Utensils } from "lucide-react";

const menuItems = [
  {
    category: "Coffee Cold Theka (Pint)",
    items: [
      "Classic Pint", "Classic Strong Pint", "Choco Pint", "Hazelnut Pint",
      "Butter Scotch Pint", "Nutella Pint", "Mango Pint", "Malka Kulfi Pint",
      "Paan Fresh Pint", "Kesar Pint", "Urban Santa Pint", "Choco Coco Pint",
      "Sugar Free Pint"
    ]
  },
  {
    category: "Royal Blend Theka",
    items: ["Tiramisu Pint", "Caramel Pint", "Irish Pint"]
  },
  {
    category: "Vintage Shake Theka",
    items: [
      "Vanilla Shake", "Butter Scotch Shake", "Chocolate Shake", "Strawberry Shake",
      "Mango Shake", "Rose Rabri Shake", "Malka Kulfi Shake", "Kit Kat Shake",
      "Choco Oreo Shake", "Choco Chips Shake", "Tutti Fruity Shake", "Rasmalai Shake",
      "Red Velvet Shake", "Cheese Cake Shake", "Tiramisu Cake Shake"
    ]
  },
  {
    category: "Cold Coffee Theka",
    items: ["Cold Coffee", "Brownie Cold Coffee", "Cold Coffee with Ice Cream"]
  },
  {
    category: "Urban Tea Theka",
    items: [
      "Ginger Tea", "Elaichi Tea", "Masala Tea", "Chocolate Tea", "Rose Tea",
      "Green Tea", "Honey Lemon Tea"
    ]
  },
  {
    category: "Garma Garam Theka",
    items: [
      "Black Coffee", "Hot Coffee", "Choco Hot Coffee", "Cappuccino", "Mocha",
      "Irish", "Hazelnut"
    ]
  },
  {
    category: "Mojitos",
    items: [
      "Virgin Wave", "Red Melon", "Green Apple", "Mango Mint", "Blue Magic",
      "Litchi Lust", "Cool Cucumber", "Chilli Mint"
    ]
  },
  {
    category: "Fruit Blend Shake",
    items: ["Paan Fresh", "Rich Saffron", "Blue Burst"]
  },
  {
    category: "Refreshing Theka",
    items: ["Fresh Lime Water", "Fresh Lime Soda", "Masala Lemonade", "Cold Lemonade"]
  },
  {
    category: "Summer Cooler",
    items: ["Kala Khatta", "Pulse Cooler", "Bull Magic", "Bull Magic Espresso"]
  },
  {
    category: "Frappe On The Rocks",
    items: [
      "Choco Passion", "Hazelnut", "Irish", "Tiramisu", "Strawberry", "Oreo",
      "Nutella", "Brownie", "Butter Scotch", "Kulfi Frappe", "Rose Rabri",
      "Caramel", "Blue Berry"
    ]
  },
  {
    category: "Freak Shakes",
    items: ["Choco Loaded", "Strawberry Monster", "Kulfi King"]
  },
  {
    category: "Smoothies",
    items: ["Strawberry Mint", "Berry Litchi"]
  },
  {
    category: "Iced Tea",
    items: [
      "Lemon", "Strawberry", "Watermelon", "Mango", "Guava", "Green Apple",
      "Peach Ice Tea"
    ]
  },
  {
    category: "Nachos",
    items: ["Desi Style Nachos", "BBQ Nachos", "Creamy Tempting Nachos"]
  },
  {
    category: "Fries",
    items: [
      "Salted", "Peri Peri", "Cream & Onion", "Indi Fries", "BBQ Fries",
      "Creamy Tempting Fries"
    ]
  },
  {
    category: "Garlic Bread",
    items: ["Standard", "Cheese", "Chilli Cheese"]
  },
  {
    category: "Fatafat Snacks",
    items: [
      "Chaat Shot", "Urban Basket", "BBQ Nachos", "Cheese Affairs",
      "Urban Pizza Basket", "Butter Pav Bhaji", "Cheese Pav Bhaji",
      "Crispy Potato Shell", "Crispy Onion Rings", "Crispy Potato Sticks",
      "Crispy Paneer Sticks"
    ]
  },
  {
    category: "Sandwich",
    items: [
      "Bombay Kacha Grilled", "Masala Sandwich", "Vegetable Grilled",
      "Cheese Chutney", "Indo Mexican", "Paneer Tandoori", "Rasmalai Sandwich",
      "Pizza Sandwich", "Veg Junglee"
    ]
  },
  {
    category: "Sandwizza",
    items: ["Veg Loaded", "Tandoori Paneer", "Cheese Overloaded", "Farm House"]
  },
  {
    category: "Open Toast",
    items: ["Margherita Toast", "Paneer Tikka Toast", "Tangy Paneer Toast"]
  },
  {
    category: "Pasta",
    items: [
      "Arrabbiata Pasta (veg)", "Alfredo Pasta (veg)", "Creamy Twist Pasta",
      "Noodle Pasta Fusion", "Cheese N Bake (Extra)"
    ]
  },
  {
    category: "Macroni",
    items: [
      "Masala Macroni", "Tandoori Spicy", "Mac N Cheese", "Exotic Macroni",
      "Cheese N Bake (Extra)"
    ]
  },
  {
    category: "Pizzas",
    items: [
      "Margherita", "Golden Corn", "Capsicum Onion Tomato", "Spicy Veg",
      "Paneer Capsicum Onion", "Country Feast", "Paneer Corn & Cheese",
      "Pasta Pizza", "Farm House", "Tandoori Paneer"
    ]
  },
  {
    category: "Burgers",
    items: [
      "Aloo Tikki", "Veg Classic", "Veg Cheese", "Tandoori Paneer",
      "Veg Tandoori", "BBQ Veg Burger", "Paneer Zinger"
    ]
  },
  {
    category: "Waffles",
    items: [
      "Oreo Waffle", "Ice Cream Waffle", "Kit Kat Waffle", "Choco Ice Cream Waffle",
      "Choco Loaded Waffle", "Nutella Overloaded"
    ]
  },
  {
    category: "Maggi",
    items: [
      "Ghar Ki Maggi", "Crispy Maggi Bhel", "Vegetable Maggi", "Cheese Maggi",
      "Tandoori Masala Maggi", "Punjabi Tadka Maggi", "Creamy Maggi Jal"
    ]
  },
  {
    category: "Brownie",
    items: ["Hot Chocolate", "Hot Chocolate (with ice cream)"]
  }
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuItems[0].category);

  const activeItems = menuItems.find(c => c.category === activeCategory)?.items || [];

  return (
    <section id="menu" className="py-16 bg-stone-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-stone-900">Our Menu</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Discover the rich flavors of our authentic cuisine, carefully prepared for an unforgettable dining experience.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto gap-3 pb-6 mb-8 no-scrollbar scroll-smooth">
          {menuItems.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`px-6 py-3 rounded-full whitespace-nowrap font-medium transition-all duration-300 ${
                activeCategory === category.category
                  ? "bg-amber-500 text-stone-900 shadow-lg shadow-amber-500/20"
                  : "bg-white text-stone-600 hover:bg-stone-200 border border-stone-200"
              }`}
            >
              {category.category.replace("Theka", "").replace("(Pint)", "").trim()}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 gap-6 min-h-[400px]">
          {activeItems.map((item, index) => {
             // Generate a pseudo-random price based on item name length
             const price = 90 + (item.length * 5) % 150;
             return (
              <div 
                key={index} 
                className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition group"
              >
                {/* Image Placeholder */}
                <div className="w-24 h-24 shrink-0 rounded-xl bg-stone-100 flex items-center justify-center text-stone-400 group-hover:bg-amber-50 transition">
                  {index % 2 === 0 ? <Coffee className="w-8 h-8" /> : <Utensils className="w-8 h-8" />}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-stone-900 text-lg leading-tight">{item}</h3>
                    <span className="font-bold text-amber-600 text-lg">₹{price}</span>
                  </div>
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-wide">
                    {activeCategory.split(" ")[0]}
                  </p>
                  <p className="text-sm text-stone-500 mt-2 line-clamp-1">
                    Delicious and freshly prepared for you.
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  );
}

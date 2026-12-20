 export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 50,
    image: "images/headphone.jpg",
    category: "AUDIO",
    description: "Rich sound,all day comfort",
    label: "POPULAR",

    oldPrice: 65,
    reviews: 128,
    fullDescription: "Enjoy high-quality sound, deep bass, and all-day comfort with these wireless headphones. Perfect for music, calls, and daily use.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",

    features: [
        "🎧 High Quality Sound",
        "🔋 Up to 40h Battery",
        "Bluetooth 5.3",
        "Lightweight Design"
    ],

    specifications: [
        { name: "Bluetooth", value: "5.3" },
        { name: "Battery Life", value: "Up to 40 Hours" },
        { name: "Connection", value: "Wireless" },
        { name: "Charging", value: "USB-C" }
    ],

    boxContents: [
        "Wireless Headphones",
        "USB-C Charging Cable",
        "User Manual"
    ]
   
  },
  {
    id: 2,
    name: "Everyday Sneakers",
    price: 80,
    image: "images/sneaker.jpg",
    category: "FOOTWEAR",
    description: "Fresh steps,effortless style",
    label: "NEW",

    fullDescription: "Step into comfort and style with these everyday sneakers. Designed for daily use, they offer a lightweight feel, durable construction, and excellent comfort for walking and casual activities.",
    stock: "In Stock" ,
    shipping: "Free shipping on orders over $50" ,
    features: [
      "👟 Comfortable Everyday Fit",
      "🪶 Lightweight Design",
      "💪 Durable Construction",
      "✨ Modern Casual Style"
    ],
    specifications: [
      { name: "Type", value: "Casual Sneakers" },
      { name: "Material", value: "Breathable Fabric" },
      { name: "Sole", value: "Rubber" },
      { name: "Usage", value: "Everyday Wear" }
    ],
    boxContents: [
       "Everyday Sneakers (1 Pair)",
       "Shoe Box"
    ],
  },
  {
    id: 3,
    name: "Classic wristwatch",
    price: 120,
    image: "images/watch_cream.png",
    category: "ACCESSORIES",
    description: "Timeless looks for every day",
    label: "" ,
    fullDescription: "Complete your look with this classic wristwatch. Featuring a timeless design, a comfortable strap, and reliable timekeeping, it's perfect for both everyday wear and special occasions.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "⌚ Classic Elegant Design",
      "🕒 Accurate Timekeeping",
      "💎 Durable Construction",
      "✨ Perfect for Everyday Wear"
    ],
    specifications: [
      { name: "Type", value: "Analog Wristwatch" },
      { name: "Display", value: "Analog" },
      { name: "Strap", value: "Comfortable Adjustable Strap" },
      { name: "Style", value: "Classic" }
    ],
    boxContents: [
      "Classic Wristwatch",
      "Watch Box",
      "User Manual"
    ]
  },
  {
    id: 4,
    name: "Urban Backpack",
    price: 36,
    image: "images/backpack_cream.png",
    category: "LIFESTYLE",
    description: "Made for wherever you go",
    label: "" ,
    fullDescription: "Carry your essentials with ease using this stylish urban backpack. Designed for everyday use, it offers plenty of storage space, comfortable shoulder straps, and a durable construction. Perfect for school, work, and travel.",
    stock: "In Stock",
    features: [
      "🎒 Spacious Storage",
      "💻 Laptop-Friendly Compartment",
      "🪶 Lightweight Design",
      "💪 Durable Material",
    ],
    specifications: [
      { name: "Type", value: "Urban Backpack" },
      { name: "Material", value: "Polyester" },
      { name: "Compartments", value: "Multiple Pockets" },
      { name: "Usage", value: "School, Work & Travel" }
    ],
    boxContents: [
      "Urban Backpack",
      "Product Care Guide"
    ],
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 45,
    image:"images/speaker.jpg",
    category: "AUDIO",
    description: "Big sound, compact design",
    label: "NEW",
    fullDescription: "Enjoy powerful sound wherever you go with this portable Bluetooth speaker. Compact, lightweight, and perfect for everyday listening.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "🔊 Clear Powerful Sound",
      "🔋 Long Battery Life",
      "Bluetooth Connection",
      "🎒 Portable Design"
    ],
    specifications: [
      { name: "Connection", value: "Bluetooth" },
      { name: "Type", value: "Portable Speaker" },
      { name: "Usage", value: "Indoor & Outdoor" }
    ],
    boxContents: [
      "Bluetooth Speaker",
      "USB Charging Cable",
      "User Manual"
    ]
  },
  {
    id: 6,
    name: "Runnig Shoes",
    price: 95,
    image: "images/runningshoes.jpg",
    category: "FOOTWEAR",
    description: "Comfort built for every step",
    label: "NEW",
    fullDescription: "Stay comfortable during every run with these lightweight running shoes, designed for support and everyday performance.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "👟 Lightweight Design",
      "Comfortable Cushioning",
      "Breathable Material",
      "Durable Rubber Sole"
    ],
    specifications: [
      { name: "Type", value: "Running Shoes" },
      { name: "Material", value: "Breathable Fabric" },
      { name: "Sole", value: "Rubber" }
    ],
    boxContents: [
      "Running Shoes (1 Pair)",
      "Shoe Box"
    ]
  },
  {
    id: 7,
    name: "Leather Wallet",
    price: 30,
    image: "images/wallet.jpg",
    category: "ACCESSORIES",
    description: "Simple style, everyday essential",
    label: "NEW",
    fullDescription: "Keep your essentials organized with this elegant leather wallet. A practical accessory with a timeless design.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "👝 Elegant Design",
      "Multiple Card Slots",
      "Compact Size",
      "Durable Material"
    ],
    specifications: [
      { name: "Type", value: "Wallet" },
      { name: "Material", value: "Leather" },
      { name: "Style", value: "Classic" }
    ],
    boxContents: [
      "Leather Wallet"
    ]
  },
  {
    id: 8,
    name: "Water Bottle",
    price: 25,
    image: "images/bottle.jpg",
    category: "LIFESTYLE",
    description: "Stay hydrated wherever you go",
    label: "NEW",
    fullDescription: "Stay hydrated throughout your day with this reusable water bottle. Perfect for work, travel, and outdoor activities.",
    stock: "In Stock",
    shipping: "Free shipping on orders over $50",
    features: [
      "💧 Reusable Design",
      "Leak-Resistant Lid",
      "Easy to Carry",
      "Durable Construction"
    ],
    specifications: [
      { name: "Type", value: "Water Bottle" },
      { name: "Usage", value: "Everyday & Outdoor" },
      { name: "Design", value: "Reusable" }
    ],
    boxContents: [
      "Water Bottle"
    ]
  }
];
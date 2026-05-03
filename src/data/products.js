export const products = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    category: 'Electronics',
    price: 6499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    baseDescription: 'High-quality wireless headphones with noise cancellation.',
    stock: 45
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    category: 'Electronics',
    price: 16999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    baseDescription: 'Advanced fitness tracking and notifications on your wrist.',
    stock: 28
  },
  {
    id: '3',
    name: 'Premium Wool Sweater',
    category: 'Fashion',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop',
    baseDescription: 'Comfortable and stylish wool blend sweater.',
    stock: 60
  },
  {
    id: '4',
    name: 'Blue Denim Jeans',
    category: 'Fashion',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    baseDescription: 'Classic fit denim jeans in timeless blue.',
    stock: 85
  },
  {
    id: '5',
    name: 'Ceramic Coffee Mug',
    category: 'Home',
    price: 999,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
    baseDescription: 'Beautiful ceramic mug perfect for your morning coffee.',
    stock: 120
  },
  {
    id: '6',
    name: 'Minimalist Wall Clock',
    category: 'Home',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop',
    baseDescription: 'Modern and sleek wall clock for any room.',
    stock: 35
  },
  {
    id: '7',
    name: 'Portable Phone Charger',
    category: 'Electronics',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    baseDescription: '20000mAh portable power bank with fast charging.',
    stock: 100
  },
  {
    id: '8',
    name: 'Classic Sunglasses',
    category: 'Fashion',
    price: 10999,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    baseDescription: 'UV-protected sunglasses in classic aviator style.',
    stock: 42
  },
  {
    id: '9',
    name: 'Bamboo Cutting Board',
    category: 'Home',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1594224457860-23bd5332a8ee?w=400&h=400&fit=crop',
    baseDescription: 'Eco-friendly bamboo cutting board for your kitchen.',
    stock: 55
  },
  {
    id: '10',
    name: 'Wireless USB Mouse',
    category: 'Electronics',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    baseDescription: 'Ergonomic wireless mouse with precision tracking.',
    stock: 76
  },
  {
    id: '11',
    name: 'Linen Shirt',
    category: 'Fashion',
    price: 5999,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop',
    baseDescription: 'Breathable linen shirt perfect for warm weather.',
    stock: 38
  },
  {
    id: '12',
    name: 'LED Desk Lamp',
    category: 'Home',
    price: 3799,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    baseDescription: 'Adjustable LED desk lamp with USB charging port.',
    stock: 48
  }
];

export const categories = ['Electronics', 'Fashion', 'Home'];

// Helper to format prices in Indian Rupee format (with Indian comma system)
export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

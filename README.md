# E-Commerce Marketplace

A modern, fully functional React e-commerce marketplace with product browsing, AI-powered product descriptions, and shopping cart management.

## Features

- **Home Page** - Hero section, featured products, and category showcase
- **Product Listing (PLP)** - Browse all products with filtering by category and sorting by price
- **Product Details (PDP)** - View detailed product information with Claude AI-generated descriptions
- **Shopping Cart** - Add/remove items, adjust quantities, with persistent localStorage storage
- **AI Integration** - Claude API automatically generates compelling product descriptions
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Fast Development** - Built with Vite for lightning-fast dev server and HMR

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Build tool and dev server |
| **Tailwind CSS 3** | Styling |
| **React Router 6** | Client-side routing |
| **React Context** | State management (cart) |
| **Anthropic SDK** | Claude AI integration |
| **JavaScript (JSX)** | No TypeScript overhead |

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key (get one at https://console.anthropic.com)

### Installation

```bash
# Clone or download the project
cd ecommerce-marketplace

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your Anthropic API key to .env.local
# VITE_ANTHROPIC_API_KEY=sk-ant-...your-key-here...
```

### Development

```bash
# Start dev server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── home/              # Home page components (Hero, Featured, Categories)
│   ├── plp/               # Product Listing Page (Grid, Card, Filters, Sort)
│   ├── pdp/               # Product Detail Page (Detail, Description, Price, Quantity)
│   ├── cart/              # Shopping cart (Sidebar, Items, Summary)
│   └── shared/            # Shared components (Header, Footer, Spinner)
├── context/
│   └── CartContext.jsx    # Cart state management with localStorage
├── data/
│   └── products.js        # Mock product data (12 products, 3 categories)
├── utils/
│   ├── api.js             # Anthropic SDK setup for Claude
│   └── storage.js         # localStorage helpers
├── App.jsx                # Main app with routing
├── main.jsx               # React entry point
└── index.css              # Tailwind styles
```

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page with hero, featured products, categories |
| `/products` | PLP | Product listing with filtering and sorting |
| `/products/:id` | PDP | Product details with Claude-generated description |
| `/cart` | Cart | Shopping cart with checkout summary |

## Key Features Explained

### Claude AI Integration

Product descriptions are dynamically generated using Claude API when you visit a product detail page:

```javascript
// Automatically called in DescriptionSection.jsx
generateProductDescription(productName, category)
```

Shows a loading spinner while fetching, with fallback to default description if the API fails.

### Cart Management

Cart state is managed via React Context with automatic localStorage persistence:

```javascript
// Use cart anywhere in your app
const { items, addToCart, removeFromCart, updateQuantity, clearCart } = useCart()
```

Cart persists across page refreshes and browser sessions.

### Filtering & Sorting

- **Filter by Category**: Click category buttons to filter products
- **Sort Options**:
  - Newest (default)
  - Price: Low to High
  - Price: High to Low

Filters are bookmarkable via URL query params (`?category=Electronics`)

## Development Notes

### Mock Data

The app uses 12 mock products across 3 categories:
- **Electronics**: Headphones, Smart Watch, Phone Charger, USB Mouse (4 items)
- **Fashion**: Wool Sweater, Denim Jeans, Sunglasses, Linen Shirt (4 items)
- **Home**: Coffee Mug, Wall Clock, Cutting Board, LED Lamp (4 items)

All mock data is in `src/data/products.js`. To use a real backend API, replace this module with API calls.

### Styling

All styling uses Tailwind CSS utility classes. No additional CSS files are needed. Customize colors and spacing via `tailwind.config.js`.

### Performance

- **Vite HMR** - Hot module reloading for instant updates during development
- **Code Splitting** - React Router lazy loads pages automatically
- **Production Build** - Optimized minified output (~324KB gzipped)

## Environment Variables

Create a `.env.local` file in the project root:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...your-api-key...
```

Without this key, the app will still work but show a fallback description for products.

## Future Enhancements

- [ ] User authentication & accounts
- [ ] Wishlist functionality
- [ ] Product reviews & ratings
- [ ] Search functionality
- [ ] Payment processing
- [ ] Order history
- [ ] Admin dashboard
- [ ] Real backend API integration

## Troubleshooting

| Issue | Solution |
|---|---|
| Port 3000 already in use | Change port in `vite.config.js` `server.port` |
| Claude descriptions not loading | Check `VITE_ANTHROPIC_API_KEY` in `.env.local` |
| Cart not persisting | Check browser localStorage is enabled |
| Placeholder images not loading | Ensure internet connection (uses placeholder.com) |

## License

Open source - use freely for learning and projects.

---

Built with React, Vite, and Claude AI.

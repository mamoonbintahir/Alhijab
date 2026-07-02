# AlHijab - Premium Islamic Fashion E-Commerce

A modern MERN stack e-commerce application for premium Islamic fashion, featuring a React + Vite frontend with beautiful animations and an Express.js backend with MongoDB.

## Features

✨ **Modern Design**
- Responsive mobile-first design
- Beautiful animations with Framer Motion
- Premium color scheme (lavender, rose, cream)
- Elegant serif and sans-serif typography

🛍️ **E-Commerce Functionality**
- Product browsing with category filters
- Product detail pages with size and color selection
- Shopping cart management
- Checkout process with customer information
- Order confirmation with order tracking
- Cash on Delivery payment method

🚀 **Technology Stack**

**Frontend:**
- React 18
- Vite
- React Router v6
- Framer Motion (animations)
- Tailwind CSS
- Axios (HTTP client)

**Backend:**
- Express.js
- MongoDB with Mongoose
- CORS support

## Project Structure

```
alhijab-ecommerce/
├── backend/
│   ├── models/
│   │   ├── productModel.js
│   │   └── orderModel.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── seed.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── OrderConfirmation.jsx
│   │   ├── context/
│   │   │   └── CartContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- npm or pnpm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd alhijab-ecommerce
```

2. **Install dependencies**
```bash
npm run install-all
```

Or manually:
```bash
# Root dependencies
npm install

# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### Configuration

1. **Backend Setup (.env)**
```bash
cd backend
# Edit .env with your MongoDB URI
PORT=5000
MONGODB_URI=mongodb://localhost:27017/alhijab
NODE_ENV=development
```

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/alhijab?retryWrites=true&w=majority
```

2. **Seed Sample Data**
```bash
cd backend
node seed.js
```

### Running the Application

#### Option 1: Run Both Servers Concurrently
```bash
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:5173`

#### Option 2: Run Separately
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend
npm run frontend
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products?category=hijabs` - Get products by category
- `GET /api/products/:id` - Get single product

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status

## Features in Detail

### Frontend

**Home Page**
- Hero section with animated gradient background
- Featured products section
- Why Choose AlHijab section
- Smooth scroll animations

**Shop Page**
- Product grid with filtering
- Category filter sidebar
- Sort by price and newest
- Responsive layout for all screen sizes

**Product Detail**
- High-quality product display
- Size and color selection
- Quantity selector
- Add to cart functionality
- Stock availability indicator

**Shopping Cart**
- View all cart items
- Update quantities
- Remove items
- Cart summary with total
- Proceed to checkout

**Checkout**
- Customer information form
- Order summary
- Cash on Delivery information
- Order placement

**Order Confirmation**
- Order details display
- Shipping information
- Items breakdown
- Next steps information

### Backend

**Product Management**
- MongoDB schema for products
- Support for multiple sizes and colors
- Featured product flag
- Stock management

**Order Management**
- Complete order tracking
- Customer information storage
- Order status management
- Order history

## Customization

### Colors
Edit `frontend/tailwind.config.js` to customize the color scheme:
```js
colors: {
  primary: '#9b7d9f',      // Lavender
  secondary: '#d4a5d4',    // Light purple
  accent: '#c49fb0',       // Rose
  dark: '#2d2d2d',         // Dark gray
  light: '#f5f3f7',        // Off-white
}
```

### Fonts
Update `frontend/src/index.css` to change fonts:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@700&family=YourFont2:wght@300;400;500;600&display=swap');
```

### Products
Add products through the MongoDB database or modify `backend/seed.js` and run `node seed.js`

## Performance Features

- ✅ Skeleton loaders during data fetching
- ✅ Smooth animations with Framer Motion
- ✅ Responsive images
- ✅ Cart persistence with localStorage
- ✅ Optimized API calls with Axios
- ✅ Mobile-first design

## Deployment

### Backend (Heroku/Railway/Render)
1. Set environment variables
2. Deploy from GitHub
3. Configure MongoDB URI

### Frontend (Vercel/Netlify)
1. Configure backend API URL in production
2. Deploy from GitHub
3. Set up automatic deployments

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions, please open an issue in the repository.

---

Built with ❤️ for modest fashion

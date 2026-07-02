# Quick Start Guide - AlHijab E-Commerce

Get the AlHijab e-commerce application running in 5 minutes!

## Prerequisites

Before starting, ensure you have:
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB** running locally OR MongoDB Atlas account - [Sign up](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)

## 1. Install All Dependencies

```bash
npm run install-all
```

This will install:
- Root level: `concurrently` (for running both servers)
- Backend: `express`, `mongoose`, `cors`, `dotenv`
- Frontend: `react`, `react-router-dom`, `framer-motion`, `axios`, `tailwindcss`

## 2. Configure MongoDB

### Option A: Local MongoDB
Make sure MongoDB is running on your system:
```bash
# macOS with Homebrew
brew services start mongodb-community

# Windows
# Start MongoDB Community from Services

# Linux
sudo systemctl start mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Update `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alhijab?retryWrites=true&w=majority
```

## 3. Seed Sample Data

Add 6 featured products to your database:

```bash
cd backend
node seed.js
```

Expected output:
```
MongoDB connected
Cleared existing products
✅ Seeded 6 products successfully
```

## 4. Start the Application

Run both backend and frontend simultaneously:

```bash
npm run dev
```

You'll see:
```
Backend: Server running on port 5000
Frontend: Local: http://localhost:5173/
```

Open your browser to **http://localhost:5173**

## 5. Explore the App

### Home Page
- See featured products with animations
- Learn about AlHijab benefits
- Navigate to shop

### Shop Page
- Filter products by category (hijabs, abayas, jilbabs, accessories)
- Sort by price or newest
- View all 6 sample products

### Product Page
- View product details
- Select size and color
- Adjust quantity
- Add to cart

### Cart
- View all items
- Update quantities
- See price breakdown
- Proceed to checkout

### Checkout
- Enter delivery information
- Review order summary
- Place order with Cash on Delivery

### Order Confirmation
- View order details and ID
- See tracking information
- Get next steps

## Available Commands

```bash
# Start both servers
npm run dev

# Start only backend
npm run backend

# Start only frontend
npm run frontend

# Build frontend for production
cd frontend && npm run build

# Preview production build
cd frontend && npm run preview
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running or check your connection string in `backend/.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** 
- Change PORT in `backend/.env` to a different port
- Or kill the process: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

### Dependencies Not Installing
```
npm ERR! code ERESOLVE
```
**Solution:** Use `npm install --legacy-peer-deps` in the affected directory

### Vite Hot Reload Not Working
**Solution:** 
- Restart the frontend: `npm run frontend`
- Check that `frontend/vite.config.js` has correct port

## Project Structure at a Glance

```
┌─ backend/          # Express + MongoDB
│  ├─ models/        # Data schemas
│  ├─ routes/        # API endpoints
│  ├─ server.js      # Express app
│  ├─ seed.js        # Sample data
│  └─ .env           # Config
│
└─ frontend/         # React + Vite
   ├─ src/
   │  ├─ pages/      # Home, Shop, Cart, etc.
   │  ├─ components/ # Reusable components
   │  ├─ context/    # Cart state
   │  └─ App.jsx     # Main component
   ├─ vite.config.js # Vite config
   └─ index.html     # Entry point
```

## Next Steps

### Development
1. Modify products in `backend/seed.js`
2. Update colors in `frontend/tailwind.config.js`
3. Customize fonts in `frontend/src/index.css`
4. Add more pages/components as needed

### Deployment
1. **Backend**: Deploy to Heroku, Railway, or Render
2. **Frontend**: Deploy to Vercel or Netlify
3. Update API URL in production

### Features to Add
- [ ] User authentication & accounts
- [ ] Wishlist functionality
- [ ] Product reviews & ratings
- [ ] Email order notifications
- [ ] Admin dashboard
- [ ] Payment integration (Stripe, etc.)
- [ ] Search functionality
- [ ] Product recommendations

## API Reference

### Products
```
GET /api/products                 # All products
GET /api/products?category=hijabs # By category
GET /api/products/:id             # Single product
```

### Orders
```
POST /api/orders                  # Create order
GET /api/orders                   # All orders
GET /api/orders/:id               # Single order
```

## Support

For issues:
1. Check the main [README.md](./README.md)
2. Review console logs for errors
3. Check MongoDB connection
4. Ensure all ports are available

---

**Happy coding!** 🎉 Your AlHijab store is now running!

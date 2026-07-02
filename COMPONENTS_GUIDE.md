# AlHijab Components Guide

Complete reference for all components and their usage.

## Backend Components

### Models

#### `backend/models/productModel.js`
MongoDB schema for products.

**Fields:**
- `name` (String, required) - Product name
- `description` (String, required) - Product description
- `price` (Number, required) - Product price
- `category` (String, enum: hijabs/abayas/jilbabs/accessories)
- `images` (Array of Strings) - Product image URLs
- `sizes` (Array: XS, S, M, L, XL, XXL)
- `colors` (Array of Objects) - {name, hex}
- `stock` (Number, default: 0) - Quantity available
- `isFeatured` (Boolean, default: false) - Featured product flag
- `createdAt` (Date, auto) - Creation timestamp

**Usage:**
```javascript
import Product from './models/productModel.js';
const product = await Product.findById(id);
```

#### `backend/models/orderModel.js`
MongoDB schema for customer orders.

**Fields:**
- `customer` (Object)
  - `name` (String, required)
  - `email` (String, required)
  - `phone` (String, required)
  - `address` (String, required)
  - `city` (String, required)
  - `postalCode` (String, required)
- `items` (Array of Objects)
  - `productId` (ObjectId, ref: Product)
  - `name`, `price`, `quantity`, `size`, `color`
- `total` (Number, required) - Total order amount
- `status` (String, enum: pending/confirmed/shipped/delivered/cancelled)
- `paymentMethod` (String, default: 'cash-on-delivery')
- `createdAt` (Date, auto)

**Usage:**
```javascript
import Order from './models/orderModel.js';
const order = await Order.create(orderData);
```

### Routes

#### `backend/routes/productRoutes.js`
REST API endpoints for product management.

**Endpoints:**
- `GET /api/products` - Get all products
- `GET /api/products?category=hijabs` - Filter by category
- `GET /api/products?isFeatured=true` - Get featured products
- `GET /api/products/:id` - Get single product by ID
- `POST /api/products` - Create new product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

#### `backend/routes/orderRoutes.js`
REST API endpoints for order management.

**Endpoints:**
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders with populated products
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status

### Server

#### `backend/server.js`
Express.js application setup and configuration.

**Features:**
- CORS enabled for frontend requests
- JSON body parser middleware
- MongoDB connection on startup
- Route mounting
- Health check endpoint at `/api/health`

---

## Frontend Components

### Pages

#### `frontend/src/pages/Home.jsx`
Landing page with hero section and featured products.

**Sections:**
- Hero banner with gradient background and animations
- Featured products grid (6 products)
- Why Choose AlHijab section with benefits
- Smooth scroll animations

**Props:** None (uses Context)

**State:**
- `featuredProducts` - Array of featured products
- `loading` - Loading state

**Key Features:**
- Framer Motion animations
- Responsive design
- Real-time product fetching

#### `frontend/src/pages/Shop.jsx`
Product catalog with filtering and sorting.

**Features:**
- Category filter sidebar
- Sort options (newest, price-low, price-high)
- Product grid display
- Responsive layout (1/2/3 columns)

**Filters:**
- Category: All, Hijabs, Abayas, Jilbabs, Accessories
- Sort: Newest, Price Low to High, Price High to Low

#### `frontend/src/pages/ProductDetail.jsx`
Individual product page with purchase options.

**Features:**
- High-quality product image display
- Size selection buttons
- Color picker with hex preview
- Quantity adjuster
- Add to cart functionality
- Stock availability indicator

**State:**
- `product` - Selected product data
- `quantity` - Selected quantity
- `selectedSize` - Selected size
- `selectedColor` - Selected color
- `message` - Feedback message

#### `frontend/src/pages/Cart.jsx`
Shopping cart display and management.

**Features:**
- List all cart items
- Update quantities
- Remove items
- Order summary with total
- Proceed to checkout button
- Clear cart button
- Empty cart state

**Shows:**
- Product image, name, size, color
- Unit price and subtotal
- Running total
- Free shipping info

#### `frontend/src/pages/Checkout.jsx`
Order placement form.

**Form Fields:**
- Full Name
- Email
- Phone Number
- Address
- City
- Postal Code

**Features:**
- Order summary sidebar
- Item breakdown
- Total calculation
- Payment method info (COD)
- Form validation
- Loading state

**Submission:**
- POST to `/api/orders`
- Clears cart on success
- Redirects to confirmation page

#### `frontend/src/pages/OrderConfirmation.jsx`
Order success page with details.

**Displays:**
- Success message with emoji
- Order ID
- Order status
- Shipping information
- Item details breakdown
- Order total
- Next steps information
- Links to continue shopping

**State:**
- `order` - Fetched order data
- `loading` - Loading state

### Components

#### `frontend/src/components/Header.jsx`
Navigation header with cart icon.

**Features:**
- Logo (links to home)
- Navigation menu (Home, Shop, About)
- Cart icon with item count badge
- Mobile hamburger menu
- Sticky positioning
- Smooth animations

**Mobile:**
- Collapsible menu
- Touch-friendly buttons

#### `frontend/src/components/Footer.jsx`
Site footer with links and information.

**Sections:**
- About AlHijab
- Shop categories (links to filtered shop)
- Customer service links
- Social media links
- Copyright and legal links

**Links:**
- Category filters: /shop?category=hijabs, etc.
- Policy pages (not implemented yet)

#### `frontend/src/components/ProductCard.jsx`
Reusable product display component.

**Props:**
```jsx
<ProductCard product={productObject} />
```

**Product Object:**
- `_id` - Product ID
- `name` - Product name
- `images` - Image array
- `price` - Product price
- `description` - Short description
- `stock` - Available quantity
- `colors` - Color array
- `isFeatured` - Featured flag

**Features:**
- Hover animations
- Product image with fallback
- Featured badge
- Color swatches preview
- Stock status indicator
- Link to detail page

### Context

#### `frontend/src/context/CartContext.jsx`
Global cart state management.

**Provider:** `<CartProvider>`

**Hook:** `useCart()`

**Provides:**
```javascript
{
  cart,              // Array of cart items
  addToCart,         // Function
  removeFromCart,    // Function
  updateQuantity,    // Function
  clearCart,         // Function
  getTotalPrice      // Function
}
```

**Cart Item Structure:**
```javascript
{
  _id,              // Product ID
  name,
  price,
  quantity,
  size,
  color,
  images,
  // ... all product fields
}
```

**Persistence:**
- Auto-saves to localStorage
- Auto-loads on app start
- Syncs across browser tabs

### Styling

#### `frontend/src/index.css`
Global styles with Tailwind utilities.

**Custom Components:**
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary/outline button
- `.section-padding` - Consistent section padding
- `.container-max` - Max-width container

**Fonts:**
- Playfair Display for headings
- Inter for body text

**Animations:**
- fadeInUp animation defined
- Used with Framer Motion

## Integration Examples

### Fetching Products
```jsx
const [products, setProducts] = useState([]);

useEffect(() => {
  axios.get('/api/products')
    .then(res => setProducts(res.data))
    .catch(err => console.error(err));
}, []);
```

### Using Cart
```jsx
import { useCart } from '../context/CartContext';

export function MyComponent() {
  const { addToCart, cart, getTotalPrice } = useCart();
  
  const handleAdd = () => {
    addToCart(product, quantity, size, color);
  };
  
  return <div>{cart.length} items - ${getTotalPrice()}</div>;
}
```

### Creating Order
```jsx
const orderData = {
  customer: {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    address: '123 Main St',
    city: 'New York',
    postalCode: '10001'
  },
  items: cartItems,
  total: 259.99,
  paymentMethod: 'cash-on-delivery'
};

axios.post('/api/orders', orderData)
  .then(res => navigate(`/order-confirmation/${res.data._id}`))
  .catch(err => console.error(err));
```

## File Sizes

| Component | Size | Notes |
|-----------|------|-------|
| App.jsx | Small | Main routing |
| Home.jsx | Medium | Multiple sections |
| Shop.jsx | Medium | Filtering logic |
| ProductDetail.jsx | Medium | Complex form |
| Cart.jsx | Medium | State management |
| Checkout.jsx | Large | Form handling |
| OrderConfirmation.jsx | Medium | Data display |
| Header.jsx | Small | Navigation |
| Footer.jsx | Small | Static links |
| ProductCard.jsx | Small | Reusable |
| CartContext.jsx | Medium | State management |

## Performance Notes

- Components use React.memo implicitly through Vite optimization
- Animations use Framer Motion for GPU acceleration
- Images use CSS background gradients as fallback
- API calls debounced by React's effect dependencies
- Cart persisted to localStorage (no re-fetch needed)

## Responsive Breakpoints (Tailwind)

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Components use:
- `md:` for tablet
- `lg:` for desktop
- Stack vertically by default

---

This guide covers all major components and their purposes. For more details, check individual component files and their inline comments.

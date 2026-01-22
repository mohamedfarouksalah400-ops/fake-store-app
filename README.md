# Fake Store - Technical Assessment

A complete React application built for a technical assessment using the Fake Store API.

## Features

### Core Features
- ✅ **Product Listing Page** - Display products with sorting, filtering, and pagination
- ✅ **Product Details Page** - View detailed information about each product
- ✅ **Create Product Page** - Form to create new products with validation
- ✅ **Cart Functionality** - Add, update, and remove products from cart
- ✅ **Authentication** - Mock authentication with protected routes

### Technical Highlights
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- React Context for state management (Auth & Cart)
- Tailwind CSS for styling
- Fully responsive design (mobile & desktop)
- Error handling and loading states
- Clean, modular architecture

## Tech Stack

- **React** 18.2.0
- **Vite** 5.0.8
- **React Router DOM** 6.20.0
- **Axios** 1.6.2
- **Tailwind CSS** 3.3.6

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Loader.jsx
│   ├── ErrorMessage.jsx
│   ├── EmptyState.jsx
│   ├── ProductCard.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/            # React Context providers
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── pages/              # Page components
│   ├── ProductListing.jsx
│   ├── ProductDetails.jsx
│   ├── CreateProduct.jsx
│   ├── Cart.jsx
│   └── Login.jsx
├── services/           # API services
│   └── api.js
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Features Details

### Product Listing Page
- Fetches products from Fake Store API
- Displays products in a responsive grid
- Sorting options: Price (ascending/descending)
- Category filtering
- Pagination (10 products per page)
- Loading and error states
- Empty state handling

### Product Details Page
- Shows complete product information
- Add to cart functionality
- Navigation back to products

### Create Product Page
- Form validation for all fields
- Price validation (must be positive)
- URL validation for image field
- Loading states during submission
- Success/error messages
- Protected route (requires authentication)

### Cart Page
- View all cart items
- Update quantities
- Remove items
- Calculate total price
- Clear cart functionality
- Protected route (requires authentication)

### Authentication
- Mock authentication (any credentials work)
- Login page
- Protected routes for Create Product and Cart
- Persistent login state using localStorage
- User info displayed in navbar

## API Endpoints Used

- `GET /products` - Get all products
- `GET /products/:id` - Get product by ID
- `GET /products/categories` - Get all categories
- `POST /products` - Create a new product
- `POST /auth/login` - Login (mock)

## Deployment

This project is ready to be deployed on Vercel or Netlify:

### Vercel
1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Vite and configure the build

### Netlify
1. Push your code to GitHub
2. In Netlify, add a new site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`

## Notes

- The Fake Store API is a mock API and does not persist data after refresh
- Authentication is mock-based - any username/password combination will work
- Cart data is stored in localStorage
- All routes are protected except Product Listing, Product Details, and Login

## License

This project is created for technical assessment purposes.


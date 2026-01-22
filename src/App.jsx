import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import ProductListing from './pages/ProductListing';
import ProductDetails from './pages/ProductDetails';
import CreateProduct from './pages/CreateProduct';
import Cart from './pages/Cart';
import Login from './pages/Login';

// Component to handle GitHub Pages 404 redirect
function RedirectHandler() {
  const location = useLocation();

  useEffect(() => {
    // Handle GitHub Pages redirect from 404.html
    if (location.search) {
      const params = new URLSearchParams(location.search);
      const redirectPath = params.get('/');
      if (redirectPath) {
        // Clean up the URL
        const cleanPath = redirectPath.replace(/~and~/g, '&');
        window.history.replaceState({}, '', cleanPath);
        window.location.reload();
      }
    }
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen bg-gray-50">
            <RedirectHandler />
            <Navbar />
            <Routes>
              <Route path="/" element={<ProductListing />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/create-product"
                element={
                  <ProtectedRoute>
                    <CreateProduct />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/cart"
                element={
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;


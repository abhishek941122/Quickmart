import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import CategoryList from "./components/CategoryList";
import ProductGrid from "./components/ProductGrid";
import CartSidebar from "./components/CartSidebar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import MyOrders from "./pages/MyOrders";

function HomePage({ onCartClick }) {
  return (
    <>
      <Header onCartClick={onCartClick} />
      <div className="bg-green-50 border-b border-green-100">
        <div className="max-w-6xl mx-auto px-4 py-2 text-sm text-green-800 flex items-center gap-2">
          <span className="font-semibold">⚡ Delivery in 10–12 mins</span>
          <span className="text-green-600">•</span>
          <span>Delivering to your location</span>
        </div>
      </div>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <CategoryList />
        <ProductGrid />
      </main>
    </>
  );
}

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route
          path="/"
          element={<HomePage onCartClick={() => setIsCartOpen(true)} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/my-orders" element={<MyOrders />} />

        {/* Example of protected page (you can use later for Checkout) */}
        {/* <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        /> */}
      </Routes>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}

export default App;
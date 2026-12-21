import React from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminOrders from "./pages/AdminOrders";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import CartPage from "./pages/CartPage";
import Account from "./pages/Account";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { AboutProvider } from "./context/AboutContext";
import { ServiceProvider } from "./context/ServiceContext";
import { ContactProvider } from "./context/ContactContext";
import { LanguageProvider } from "./context/LanguageContext";
import Help from "./pages/Help";
import CurtainAssistant from "./components/CurtainAssistant";

import { Routes, Route } from "react-router-dom";
import RequireAuth from "./components/RequireAuth";
import RequireAdmin from "./components/RequireAdmin";

import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AboutProvider>
          <ServiceProvider>
            <ContactProvider>
              <CartProvider>
                <Header />
                <CurtainAssistant />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/account" element={<RequireAuth><Account /></RequireAuth>} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/products/:id" element={<ProductDetail />} />

                  <Route
                    path="/checkout"
                    element={
                      <RequireAuth>
                        <Checkout />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/payment"
                    element={
                      <RequireAuth>
                        <Payment />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/orders"
                    element={
                      <RequireAuth>
                        <Orders />
                      </RequireAuth>
                    }
                  />

                  <Route
                    path="/admin"
                    element={
                      <RequireAdmin>
                        <Admin />
                      </RequireAdmin>
                    }
                  />
                  <Route
                    path="/admin/orders"
                    element={
                      <RequireAdmin>
                        <AdminOrders />
                      </RequireAdmin>
                    }
                  />
                </Routes>
              </CartProvider>
            </ContactProvider>
          </ServiceProvider>
        </AboutProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;

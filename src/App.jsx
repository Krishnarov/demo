import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserLayout from './layouts/UserLayout'
import AdminLayout from './layouts/AdminLayout'

// User Pages
import Home from './pages/user/Home'
import ProductDetails from './pages/user/ProductDetails'
import Cart from './pages/user/Cart'

// Admin Pages
import Dashboard from './pages/admin/Dashboard'
import Products from './pages/admin/Products'

function App() {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

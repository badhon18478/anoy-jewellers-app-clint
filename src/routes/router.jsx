// src/routes/Router.jsx
import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import AdminLayout from '../layouts/AdminLayout';

import PrivateRoute from '../contexts/PrivateRoute';
import AdminRoute from '../contexts/AdminRoute';

// Public Pages
import Home from '../pages/HomePage';
import Products from '../pages/ProductsPage';
import ProductDetail from '../pages/ProductDetailPage';
import About from '../pages/AboutPage';
import Contact from '../pages/ContactPage';
import Cart from '../pages/Cart';
import NotFound from '../pages/Error';

// Auth Pages
import Login from '../pages/LoginPage';
import Register from '../pages/RegisterPage';
import ForgotPassword from '../pages/ForgetPassword';

// User Dashboard Pages
import UserOverview from '../pages/dashboard/user/UserOverview';
import UserOrders from '../pages/dashboard/user/UserOverview';
import UserWishlist from '../pages/dashboard/user/UserWishlist';
import UserProfile from '../pages/dashboard/user/UserProfile';
import UserReviews from '../pages/dashboard/user/UserReviews';

// Admin Dashboard Pages
import AdminOverview from '../pages/dashboard/admin/AdminOverview';
import AdminProducts from '../pages/dashboard/admin/AdminProducts';
import AdminOrders from '../pages/dashboard/admin/AdminOrders';
import AdminUsers from '../pages/dashboard/admin/AdminUsers';
import AdminGoldPrice from '../pages/dashboard/admin/AdminGoldPrice';
import AdminReviews from '../pages/dashboard/admin/AdminGoldPrice';
import AdminAddProduct from '../pages/dashboard/admin/Adminaddproduct';

const router = createBrowserRouter([
  // ── Public / Main Layout ─────────────────────────────────
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <ProductDetail /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      {
        path: 'cart',
        element: (
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        ),
      },
    ],
  },

  // ── Auth Pages (no layout) ───────────────────────────────
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/forgot-password', element: <ForgotPassword /> },

  // ── User Dashboard ───────────────────────────────────────
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <UserOverview /> },
      { path: 'orders', element: <UserOrders /> },
      { path: 'wishlist', element: <UserWishlist /> },
      { path: 'profile', element: <UserProfile /> },
      { path: 'reviews', element: <UserReviews /> },
    ],
  },

  // ── Admin Dashboard ──────────────────────────────────────
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminOverview /> },
      { path: 'products', element: <AdminProducts /> },
      { path: 'orders', element: <AdminOrders /> },
      { path: 'users', element: <AdminUsers /> },
      { path: 'gold-price', element: <AdminGoldPrice /> },
      { path: 'reviews', element: <AdminReviews /> },
      { path: 'add-product', element: <AdminAddProduct /> },
    ],
  },

  // ── 404 ─────────────────────────────────────────────────
  { path: '*', element: <NotFound /> },
]);

export default router;

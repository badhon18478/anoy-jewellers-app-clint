// src/layouts/MainLayout.jsx
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
  const location = useLocation();
  // Cart & detail pages don't need footer padding adjustment
  const noFooter = ['/login', '/register', '/forgot-password'];
  if (noFooter.includes(location.pathname)) return <Outlet />;

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;

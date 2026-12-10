import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation, Navigate, matchPath } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Career from './pages/Career';
import Enquiry from './pages/Enquiry';
import Navbar from './components/Navbar';
import Product from './pages/Product';
import IceCreamFriedChickenLoader from './IceCreamFriedChickenLoader/IceCreamFriedChickenLoader';
import './App.css';
import Admin from '../src/pages/admin/Admin.jsx';
import AdminDashboard from '../src/pages/admin/AdminDashboard.jsx';
import AdminCareers from '../src/pages/admin/AdminCareers.jsx';
import AdminFranchise from '../src/pages/admin/AdminFranchise.jsx';
import AdminProducts from '../src/pages/admin/AdminProducts.jsx';
import AdminOffers from '../src/pages/admin/AdminOffer.jsx';
import FloatingSocialMenu from './components/FloatingSocialMenu.jsx';
import FranchisePage from './pages/FranchisePage.jsx';
import Footer from './components/Footer.jsx';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// Layout with persistent Navbar
const Layout = () => (
  <>
    <Navbar />
    <Outlet />
    <FloatingSocialMenu />
    <Footer />
  </>
);

const AppRoutes = () => {
  const { pathname } = useLocation();
  const isProductPage = Boolean(matchPath('/products', pathname));
  const [loading, setLoading] = useState(!isProductPage);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <>
      {loading && !isProductPage ? (
        <IceCreamFriedChickenLoader />
      ) : (
        <>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="products" element={<Product />} />
              <Route path="franchise" element={<FranchisePage />} />
              <Route path="career" element={<Career />} />
              <Route path="enquiry" element={<Enquiry />} />
            </Route>

            {/* Admin Login */}
            <Route path="/admin" element={<Admin setIsAuthenticated={setIsAuthenticated} />} />

            {/* Admin Dashboard (Protected) */}
            <Route
              path="/dashboard/*"
              element={
                isAuthenticated ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/admin" replace />
                )
              }
            >
              <Route path="offers" element={<AdminOffers />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="franchise" element={<AdminFranchise />} />
              <Route path="careers" element={<AdminCareers />} />
            </Route>
          </Routes>
        </>
      )}
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;

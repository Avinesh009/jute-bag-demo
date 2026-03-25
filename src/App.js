import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import WhyUs from './pages/WhyUs';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('ecojute_admin') === 'true';
  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }
  return children;
};

function AppContent() {
  const { isAdmin } = useAdmin();
  
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <>
          <Navbar />
          <Home />
          <Footer />
        </>
      } />
      <Route path="/about" element={
        <>
          <Navbar />
          <About />
          <Footer />
        </>
      } />
      <Route path="/why-us" element={
        <>
          <Navbar />
          <WhyUs />
          <Footer />
        </>
      } />
      <Route path="/blog" element={
        <>
          <Navbar />
          <Blog />
          <Footer />
        </>
      } />
      <Route path="/blog/:slug" element={
        <>
          <Navbar />
          <BlogDetail />
          <Footer />
        </>
      } />
      <Route path="/contact" element={
        <>
          <Navbar />
          <Contact />
          <Footer />
        </>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AdminProvider>
      <HelmetProvider>
        <Router>
          <AppContent />
        </Router>
      </HelmetProvider>
    </AdminProvider>
  );
}

export default App;
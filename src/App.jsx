import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import Home from './pages/Home'
import Services from './pages/Services'
import Academy from './pages/Academy'
import Team from './pages/Team'
import Beginners from './pages/Beginners'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AdminLayout from './components/admin/AdminLayout'
import ProtectedRoute from './components/admin/ProtectedRoute'
import ServicesAdmin from './pages/admin/ServicesAdmin'
import CoursesAdmin from './pages/admin/CoursesAdmin'
import TeamAdmin from './pages/admin/TeamAdmin'
import BeginnersAdmin from './pages/admin/BeginnersAdmin'

import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <ScrollToTop />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/team" element={<Team />} />
            <Route path="/beginners" element={<Beginners />} />
            <Route path="/contact" element={<Contact />} />

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/services" element={<ProtectedRoute><AdminLayout><ServicesAdmin /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/courses" element={<ProtectedRoute><AdminLayout><CoursesAdmin /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/team" element={<ProtectedRoute><AdminLayout><TeamAdmin /></AdminLayout></ProtectedRoute>} />
            <Route path="/admin/beginners" element={<ProtectedRoute><AdminLayout><BeginnersAdmin /></AdminLayout></ProtectedRoute>} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StorytimeSection from "./components/StorytimeSection";
import FamilySection from "./components/FamilySection";
import InfoSection from "./components/InfoSection";
import LibrarySection from "./components/LibrarySection";
import TestimonialSection from "./components/TestimonialSection";
import Footer from "./components/Footer";

// Pages
import Schools from "./pages/Schools";
import Library from "./pages/Library";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import BookReader from "./pages/BookReader";

// ✅ Separate inner layout for conditional header/footer
function AppContent() {
  const location = useLocation();

  // Hide global Navbar/Footer on BookReader page
  const hideLayout = location.pathname.startsWith("/book/");

  return (
    <div className="overflow-x-hidden flex flex-col min-h-screen">
      {/* Show header only if not on BookReader */}
      {!hideLayout && <Navbar />}

      {/* Page content */}
      <main className="flex-grow">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <StorytimeSection />
                <FamilySection />
                <InfoSection />
                <LibrarySection />
                <TestimonialSection />
              </>
            }
          />

          {/* Other pages */}
          <Route path="/schools" element={<Schools />} />
          <Route path="/library" element={<Library />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* BookReader Page */}
          <Route path="/book/i-like-the-rain" element={<BookReader />} />
        </Routes>
      </main>

      {/* Show footer only if not on BookReader */}
      {!hideLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}


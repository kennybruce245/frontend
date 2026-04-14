import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/register";
import Login from "./pages/login";
import Gallery from "./pages/Gallery";
import ArtworkDetail from "./pages/ArtworkDetail";
import Payment from "./pages/Payment";
import Upload from "./pages/Upload";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Community from "./pages/Community";
import ArtistDashboard from "./pages/ArtistDashboard";
import CollectorDashboard from "./pages/CollectorDashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import "./styles/global.css";

function AppLayout() {
  const location = useLocation();
  const hideFooter = location.pathname === "/register" || location.pathname === "/login" || location.pathname === "/about" || location.pathname === "/community" || location.pathname === "/artist-dashboard" || location.pathname === "/collector-dashboard";

  return (
    <>
      <Navbar />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/community" element={<Community />} />
          <Route path="/artwork/:id" element={<ArtworkDetail />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/artist-dashboard" element={<ArtistDashboard />} />
          <Route path="/collector-dashboard" element={<CollectorDashboard />} />
        </Routes>
      </div>

      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
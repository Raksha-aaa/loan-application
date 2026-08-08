import "./styles/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LoanForm from "./pages/LoanForm";
import MyApplications from "./pages/MyApplications";
import LoanStatus from "./pages/LoanStatus";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/loan-form" element={<LoanForm />} />

        <Route
          path="/my-applications"
          element={<MyApplications />}
        />

        <Route path="/status" element={<LoanStatus />} />

        <Route path="/admin" element={<AdminDashboard />} />

        {/* Wrong URL */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
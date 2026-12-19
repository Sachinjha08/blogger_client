import React from "react";
import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
// import Logout from './pages/Logout'
import MyBlog from "./pages/MyBlog";
import CreateBlog from "./pages/CreateBlog";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import useTheme from "./hooks/useTheme";

const App = () => {
  const { theme, toggle } = useTheme();
  const location = useLocation();

  return (
    <div className="app">
      <div className="bg-orbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Header theme={theme} toggleTheme={toggle} />
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "14px",
            boxShadow: "var(--shadow-lg)",
            fontSize: "0.92rem",
            fontWeight: 500,
          },
        }}
      />
      <main className="page" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* <Route path='/logout' element={<Logout />} /> */}
          <Route path="/my-blogs" element={<MyBlog />} />
          <Route path="/create-blog" element={<CreateBlog />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;

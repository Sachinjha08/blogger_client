import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiBookOpen,
  FiEdit3,
  FiLogIn,
  FiLogOut,
  FiMenu,
  FiMoon,
  FiShield,
  FiSun,
  FiUserPlus,
  FiX,
} from "react-icons/fi";
import { authActions } from "../redux/store";
import useAuth from "../hooks/useAuth";

const Header = ({ theme, toggleTheme }) => {
  const { isLogin, role } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuActive, setMenuActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // close mobile menu on navigation
  useEffect(() => setMenuActive(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    try {
      dispatch(authActions.logout());
      localStorage.removeItem("userId");
      localStorage.removeItem("role");
      toast.success("Logout successful!");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const linkClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <nav className="navbar container">
        <Link to="/" className="navbar-logo">
          <span className="logo-mark">B</span>
          <span>Blog APP</span>
        </Link>

        <ul className={`nav-links ${menuActive ? "open" : ""}`}>
          <li>
            <NavLink to="/" end className={linkClass}>
              <FiBookOpen /> Explore
            </NavLink>
          </li>
          {isLogin ? (
            <>
              <li>
                <NavLink to="/my-blogs" className={linkClass}>
                  <FiEdit3 /> My Blogs
                </NavLink>
              </li>
              <li>
                <NavLink to="/create-blog" className={linkClass}>
                  <FiEdit3 /> Create Blog
                </NavLink>
              </li>
              {role === "admin" && (
                <li>
                  <NavLink to="/admin" className={linkClass}>
                    <FiShield /> Admin
                  </NavLink>
                </li>
              )}
            </>
          ) : (
            <>
              <li>
                <NavLink to="/login" className={linkClass}>
                  <FiLogIn /> Login
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className="btn btn-primary btn-sm">
                  <FiUserPlus /> Register
                </NavLink>
              </li>
            </>
          )}
          {isLogin && (
            <li>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                <FiLogOut /> Logout
              </button>
            </li>
          )}
        </ul>

        <div className="nav-actions">
          <button
            className="icon-btn theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <span key={theme} className="theme-icon">
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </span>
          </button>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setMenuActive((m) => !m)}
            aria-label="Menu"
            aria-expanded={menuActive}
          >
            {menuActive ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

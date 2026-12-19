import React from "react";
import { Link } from "react-router-dom";
import { FiEdit3, FiHeart, FiMessageCircle } from "react-icons/fi";

// Shared split layout for Login / Register.
const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="auth-page">
    <aside className="auth-brand">
      <div className="auth-brand-inner">
        <span className="pill">✨ Welcome to Blog APP</span>
        <h1>
          Your stories <br />
          deserve a <span className="grad-text">beautiful home.</span>
        </h1>
        <p>
          Write posts, get likes and start conversations with readers around
          the world.
        </p>
        <ul className="auth-perks">
          <li><FiEdit3 /> Publish in seconds</li>
          <li><FiHeart /> Get appreciation</li>
          <li><FiMessageCircle /> Join discussions</li>
        </ul>
      </div>
      <span className="orb orb-a" />
      <span className="orb orb-b" />
    </aside>

    <section className="auth-panel">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <span className="logo-mark">B</span> Blog APP
        </Link>
        <h2>{title}</h2>
        <p className="muted">{subtitle}</p>
        {children}
        <p className="auth-foot">{footer}</p>
      </div>
    </section>
  </div>
);

export default AuthShell;

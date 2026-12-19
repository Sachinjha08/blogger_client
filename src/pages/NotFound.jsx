import React from "react";
import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";

const NotFound = () => (
  <div className="container notfound">
    <div className="notfound-code grad-text">404</div>
    <h2>Page not found</h2>
    <p className="muted">The page you are looking for doesn’t exist or was moved.</p>
    <Link to="/" className="btn btn-primary">
      <FiHome /> Back to home
    </Link>
  </div>
);

export default NotFound;

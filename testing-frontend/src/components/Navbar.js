import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Testing Module</h2>
      <div>
        <Link to="/">Pending Tests</Link>
      </div>
    </nav>
  );
}
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-400">DocuSafe</h1>
      <div className="space-x-4">
        <Link className="hover:text-blue-300" to="/">Home</Link>
        <Link className="hover:text-blue-300" to="/upload">Upload</Link>
        <Link className="hover:text-blue-300" to="/access">Access</Link>
      </div>
    </nav>
  );
}

export default Navbar;

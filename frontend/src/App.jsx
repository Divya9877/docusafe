import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Access from "./pages/Access";
import Viewer from "./pages/Viewer";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/access" element={<Access />} />
          <Route path="/viewer/:id" element={<Viewer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

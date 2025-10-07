import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <h1 className="text-4xl font-bold mb-4">Welcome to DocuSafe</h1>
      <p className="mb-6 text-gray-300 text-center max-w-xl">
        Securely share your sensitive documents one-time with cyber shops or friends.
      </p>
      <div className="space-x-4">
        <Link to="/upload" className="px-6 py-3 bg-blue-500 rounded hover:bg-blue-600">Upload Document</Link>
        <Link to="/access" className="px-6 py-3 bg-green-500 rounded hover:bg-green-600">Access Document</Link>
      </div>
    </div>
  );
}

export default Home;

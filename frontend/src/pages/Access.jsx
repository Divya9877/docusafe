import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Access() {
  const [docId, setDocId] = useState("");
  const navigate = useNavigate();

  const handleAccess = () => {
    if (!docId) return alert("Enter the document ID or link.");
    navigate(`/viewer/${docId}`);
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-3xl font-bold mb-4">Access Document</h1>
      <input
        type="text"
        placeholder="Enter document ID or link"
        value={docId}
        onChange={(e) => setDocId(e.target.value)}
        className="mb-4 p-2 rounded text-black"
      />
      <button
        onClick={handleAccess}
        className="px-6 py-3 bg-green-500 rounded hover:bg-green-600"
      >
        Access
      </button>
    </div>
  );
}

export default Access;

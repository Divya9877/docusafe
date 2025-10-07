import React, { useState } from "react";
import axios from "axios";

function Upload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) return setMessage("Please select a file first.");

    const formData = new FormData();
    formData.append("document", file);

    try {
      // Replace URL with your backend endpoint
      const res = await axios.post("http://localhost:5000/upload", formData);
      setMessage(`Document uploaded! Access link: ${res.data.link}`);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed.");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-3xl font-bold mb-4">Upload Document</h1>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />
      <button
        onClick={handleUpload}
        className="px-6 py-3 bg-blue-500 rounded hover:bg-blue-600"
      >
        Upload
      </button>
      {message && <p className="mt-4 text-green-300">{message}</p>}
    </div>
  );
}

export default Upload;

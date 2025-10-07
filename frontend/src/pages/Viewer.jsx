import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Viewer() {
  const { id } = useParams();
  const [docUrl, setDocUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        // Replace with your backend endpoint
        const res = await axios.get(`http://localhost:5000/document/${id}`);
        setDocUrl(res.data.url);
      } catch (err) {
        console.error(err);
        setError("Document not found or expired.");
      }
    };
    fetchDocument();
  }, [id]);

  return (
    <div className="flex flex-col items-center mt-20">
      {error && <p className="text-red-500">{error}</p>}
      {docUrl ? (
        <iframe
          src={docUrl}
          title="Document Viewer"
          className="w-full max-w-3xl h-[600px] border"
        />
      ) : (
        !error && <p>Loading document...</p>
      )}
    </div>
  );
}

export default Viewer;

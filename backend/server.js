import express from "express";
import multer from "multer";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
import fs from "fs-extra";
import path from "path";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary storage folder
const UPLOAD_FOLDER = "./uploads";
fs.ensureDirSync(UPLOAD_FOLDER);

// Configure Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_FOLDER),
  filename: (req, file, cb) => {
    const id = uuidv4();
    cb(null, `${id}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// In-memory document map (id → filepath)
const documents = new Map();

// Upload route
app.post("/upload", upload.single("document"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const id = uuidv4();
  documents.set(id, req.file.path);

  // One-time access link
  res.json({ id, link: `http://localhost:${PORT}/document/${id}` });
});

// Access/download route
app.get("/document/:id", (req, res) => {
  const { id } = req.params;
  const filepath = documents.get(id);

  if (!filepath) return res.status(404).json({ error: "Document not found or expired" });

  // Send file
  res.sendFile(path.resolve(filepath), (err) => {
    if (!err) {
      // Auto-delete after one-time access
      documents.delete(id);
      fs.remove(filepath).catch(console.error);
    }
  });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));

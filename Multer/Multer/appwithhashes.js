const express = require('express');
const multer = require('multer');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/myFileStorage')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const fileSchema = new mongoose.Schema({
  filename: String,
  contentType: String,
  hash: { type: String, unique: true },
  data: Buffer
});
const File = mongoose.model('File', fileSchema);

const HASH_STORE = path.join(__dirname, 'hashes.json');

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR);
}

let hashStore = fs.existsSync(HASH_STORE)
  ? JSON.parse(fs.readFileSync(HASH_STORE))
  : {};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, file.originalname)
});
const upload = multer({ storage });


function getFileHash(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(fileBuffer).digest('hex');
}

app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const fileHash = getFileHash(filePath);

 
    const existing = await File.findOne({ hash: fileHash });
    if (existing) {
      fs.unlinkSync(filePath); 
      return res.status(409).send('Duplicate file detected. Upload aborted.');
    }

    const fileBuffer = fs.readFileSync(filePath);

    const newFile = new File({
      filename: req.file.originalname,
      contentType: req.file.mimetype,
      hash: fileHash,
      data: fileBuffer
    });

    await newFile.save();


    hashStore[fileHash] = req.file.filename;
    fs.writeFileSync(HASH_STORE, JSON.stringify(hashStore, null, 2));

    fs.unlinkSync(filePath); 
    res.send('File uploaded and saved to MongoDB.');
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).send('Error uploading file.');
  }
});
app.get('/download-db/:filename', async (req, res) => {
  try {
    const file = await File.findOne({ filename: req.params.filename });
    if (!file) return res.status(404).send('File not found in DB.');

    res.set({
      'Content-Type': file.contentType,
      'Content-Disposition': `attachment; filename="${file.filename}"`
    });
    res.send(file.data);
  } catch (err) {
    console.error('Download error:', err);
    res.status(500).send("Error downloading file.");
  }
});

app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});

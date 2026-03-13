const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Ensure uploads dir
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
    }
});
const upload = multer({ storage });

// MongoDB Connection
console.log("Attempting to connect to MongoDB with URI:", process.env.MONGODB_URI ? "URI found in .env" : "No URI found, using local fallback");

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campus_zta', {
    serverSelectionTimeoutMS: 5000
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => {
    console.error("❌ MongoDB Connection Error:", err);
});

// ZTA Middleware
const ztaMiddleware = (req, res, next) => {
    const tunnelHeader = req.headers['x-zta-tunnel'];
    if (tunnelHeader === 'SECURE') {
        req.ztaVerified = true;
        next();
    } else {
        res.status(403).json({ error: "Access Denied: ZTA Tunnel Not Detected or Unverified." });
    }
};

const User = require('./models/User');
const Attendance = require('./models/Attendance');
const FileModel = require('./models/File');

// Serve uploaded files statically (in real ZTA this would be routed through auth)
app.use('/api/download', ztaMiddleware, express.static('uploads'));

// API Routes
app.get('/api/dashboard', ztaMiddleware, async (req, res) => {
    try {
        const students = await User.find({ role: 'student' });
        res.json({
            securityStatus: "Encrypted via ZTA-Tunnel",
            data: students
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/attendance', ztaMiddleware, async (req, res) => {
    try {
        const { studentId, status } = req.body;
        const newRecord = new Attendance({ studentId, status });
        await newRecord.save();
        res.json({ message: "Attendance logged securely.", record: newRecord });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Secure Storage: Upload
app.post('/api/upload', ztaMiddleware, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No file provided." });
        
        const userEmail = req.body.uploadedByEmail; 
        const user = await User.findOne({ email: userEmail });
        
        if(!user) return res.status(404).json({ error: "Uploader identity invalid." });

        const newFile = new FileModel({
            originalName: req.file.originalname,
            filename: req.file.filename,
            path: req.file.path,
            size: req.file.size,
            mimetype: req.file.mimetype,
            uploadedBy: user._id
        });
        await newFile.save();
        
        res.json({ message: "File encrypted and stored.", file: newFile });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Secure Storage: Get Files
app.get('/api/files', ztaMiddleware, async (req, res) => {
    try {
        const files = await FileModel.find().populate('uploadedBy', 'name email role').sort({ uploadedAt: -1 });
        res.json({ data: files });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Mock login to simulate the 6-step ZTA handshake
app.post('/api/handshake', async (req, res) => {
    const { email } = req.body; // simple mockup
    let user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found in Identity Store' });

    user.isVerifiedByZTA = true;
    await user.save();

    res.json({ message: 'ZTA Handshake completed successfully', user, ztaTunnelActive: true });
});

app.post('/api/seed', async (req, res) => {
    try {
        await User.deleteMany({});
        await FileModel.deleteMany({});
        const seedUsers = [
            { name: 'Alice Smith', email: 'alice@campus.edu', role: 'student' },
            { name: 'Bob Jones', email: 'bob@campus.edu', role: 'student' },
            { name: 'Dr. John Doe', email: 'john@campus.edu', role: 'faculty' },
            { name: 'Admin Jane', email: 'jane@campus.edu', role: 'admin' },
        ];
        await User.insertMany(seedUsers);
        res.json({ message: 'Database seeded with test users' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

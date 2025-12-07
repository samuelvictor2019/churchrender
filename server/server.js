// server/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

// static serve uploaded receipts
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- multer setup for file uploads ---
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = file.fieldname + '-' + Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// --- MySQL connection helper ---
async function getDb() {
  const pool = await mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'church',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  return pool;
}

// optional: mail transporter (if configured)
let transporter = null;
if (process.env.SMTP_HOST) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

// --- POST /api/donations  create donation (receives multipart/form-data) ---
app.post('/api/donations', upload.single('receipt'), async (req, res) => {
  try {
    const {
      type, amount, currency, recurring, frequency,
      name, email, phone, message, status
    } = req.body;

    // Basic validation
    if (!type || !amount || !name || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const receipt = req.file ? `/uploads/${req.file.filename}` : null;
    const createdAt = new Date();

    const pool = await getDb();
    const [result] = await pool.query(
      `INSERT INTO donations
        (type, amount, currency, recurring, frequency, name, email, phone, message, receipt_url, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        type,
        Number(amount),
        currency || 'NGN',
        recurring === 'true' || recurring === true ? 1 : 0,
        frequency || null,
        name,
        email,
        phone || null,
        message || null,
        receipt,
        status || 'pending',
        createdAt
      ]
    );

    const insertId = result.insertId;

    // Optional: send email to admin
    if (transporter && process.env.ADMIN_EMAIL) {
      const mailOptions = {
        from: process.env.SMTP_FROM || 'no-reply@example.com',
        to: process.env.ADMIN_EMAIL,
        subject: `New Donation Received (ID ${insertId})`,
        text: `New donation:
ID: ${insertId}
Type: ${type}
Amount: ${amount}
Recurring: ${recurring}
From: ${name} <${email}>
Status: ${status || 'pending'}
`
      };
      transporter.sendMail(mailOptions).catch(console.error);
    }

    res.json({
      id: insertId,
      type, amount, currency, recurring, frequency, name, email, phone, message,
      receipt_url: receipt,
      status: status || 'pending',
      created_at: createdAt
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- GET /api/donations  (list for admin) ---
app.get('/api/donations', async (req, res) => {
  try {
    const pool = await getDb();
    const [rows] = await pool.query(`SELECT * FROM donations ORDER BY created_at DESC LIMIT 100`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- POST /api/donations/:id/confirm  (mark as confirmed) ---
app.post('/api/donations/:id/confirm', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const pool = await getDb();
    await pool.query(`UPDATE donations SET status = 'confirmed' WHERE id = ?`, [id]);

    // optional: email donor to confirm (requires transporter)
    if (transporter) {
      // fetch donation to get donor email & name
      const [rows] = await pool.query(`SELECT * FROM donations WHERE id = ?`, [id]);
      if (rows && rows[0]) {
        const donation = rows[0];
        if (donation.email) {
          transporter.sendMail({
            from: process.env.SMTP_FROM || 'no-reply@example.com',
            to: donation.email,
            subject: 'Donation Confirmed — Thank you',
            text: `Dear ${donation.name},\n\nThank you. We confirm receipt of your donation (ID: ${donation.id}).\n\nBlessings,\nWaterGate Church`
          }).catch(console.error);
        }
      }
    }

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// --- Start server ---
const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

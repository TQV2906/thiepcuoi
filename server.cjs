require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📨 [${req.method}] ${req.path}`);
  next();
});

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ status: "API running", timestamp: new Date() });
});

// MongoDB Connection
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/thiepcuoi";
console.log("📍 MongoDB URI:", MONGO_URI);

mongoose
  .connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// Journal Schema with validation
const journalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 1000,
  },
  createdAt: { type: Date, default: Date.now, index: true },
});

// RSVP Schema with validation
const rsvpSchema = new mongoose.Schema({
  guest: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100,
  },
  attendees: {
    type: Number,
    required: true,
    min: 1,
    max: 20,
  },
  note: {
    type: String,
    trim: true,
    maxlength: 500,
  },
  eventName: {
    type: String,
    trim: true,
    maxlength: 100,
  },
  eventDate: {
    type: String,
    trim: true,
  },
  createdAt: { type: Date, default: Date.now, index: true },
});

const Journal = mongoose.model("Journal", journalSchema);
const Rsvp = mongoose.model("Rsvp", rsvpSchema);

// Input validation helper
const validateJournal = (name, message) => {
  const errors = [];

  if (!name || typeof name !== "string") {
    errors.push("Tên không hợp lệ");
  } else if (name.trim().length < 2) {
    errors.push("Tên phải có ít nhất 2 ký tự");
  } else if (name.trim().length > 100) {
    errors.push("Tên không được quá 100 ký tự");
  }

  if (!message || typeof message !== "string") {
    errors.push("Lời chúc không hợp lệ");
  } else if (message.trim().length < 5) {
    errors.push("Lời chúc phải có ít nhất 5 ký tự");
  } else if (message.trim().length > 1000) {
    errors.push("Lời chúc không được quá 1000 ký tự");
  }

  return errors;
};

const validateRsvp = (guest, attendees, note) => {
  const errors = [];

  if (!guest || typeof guest !== "string" || guest.trim().length < 2) {
    errors.push("Tên khách không hợp lệ");
  } else if (guest.trim().length > 100) {
    errors.push("Tên khách không được quá 100 ký tự");
  }

  if (!Number.isInteger(attendees) || attendees < 1 || attendees > 20) {
    errors.push("Số người tham dự phải từ 1 đến 20");
  }

  if (note && note.length > 500) {
    errors.push("Ghi chú không được quá 500 ký tự");
  }

  return errors;
};

// Journals endpoints
app.get("/api/journals", async (req, res) => {
  try {
    console.log("📥 GET /api/journals");
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 50);
    const skip = (page - 1) * limit;

    const journals = await Journal.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Journal.countDocuments();
    console.log("✅ Found", journals.length, "journals");

    res.json({
      data: journals,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("❌ GET /api/journals:", err.message);
    res.status(500).json({ error: "Failed to fetch journals" });
  }
});

app.post("/api/journals", async (req, res) => {
  try {
    console.log("📥 POST /api/journals, body:", req.body);
    const { name, message } = req.body;
    const errors = validateJournal(name, message);

    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(", ") });
    }

    const newJournal = new Journal({
      name: name.trim(),
      message: message.trim(),
    });

    const saved = await newJournal.save();
    console.log("✅ Journal saved:", saved._id);
    res.status(201).json(saved);
  } catch (err) {
    console.error("❌ POST /api/journals:", err.message);
    res.status(500).json({ error: "Failed to save journal" });
  }
});

// RSVP endpoints
app.get("/api/rsvp", async (req, res) => {
  try {
    console.log("📥 GET /api/rsvp");
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 50);
    const skip = (page - 1) * limit;

    const rsvps = await Rsvp.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Rsvp.countDocuments();
    console.log("✅ Found", rsvps.length, "rsvps");

    res.json({
      data: rsvps,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("❌ GET /api/rsvp:", err.message);
    res.status(500).json({ error: "Failed to fetch RSVPs" });
  }
});

app.post("/api/rsvp", async (req, res) => {
  try {
    console.log("📥 POST /api/rsvp, body:", req.body);
    const { guest, attendees, note, eventName, eventDate } = req.body;
    const errors = validateRsvp(guest, attendees, note);

    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(", ") });
    }

    const newRsvp = new Rsvp({
      guest: guest.trim(),
      attendees,
      note: note ? note.trim() : "",
      eventName: eventName || "Tất cả sự kiện",
      eventDate: eventDate || "",
    });

    const saved = await newRsvp.save();
    console.log("✅ RSVP saved:", saved._id);
    res.status(201).json(saved);
  } catch (err) {
    console.error("❌ POST /api/rsvp:", err.message);
    res.status(500).json({ error: "Failed to save RSVP" });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Start server
const PORT = process.env.PORT || 4000;
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n✅ API server running at http://localhost:${PORT}`);
  console.log(`📝 Available endpoints:`);
  console.log(`   GET  /api/journals`);
  console.log(`   POST /api/journals`);
  console.log(`   GET  /api/rsvp`);
  console.log(`   POST /api/rsvp\n`);
});

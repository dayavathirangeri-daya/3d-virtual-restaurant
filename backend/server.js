const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Ensure data directory and files exist
const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const reservationsFile = path.join(dataDir, "reservations.json");
const contactsFile = path.join(dataDir, "contacts.json");

if (!fs.existsSync(reservationsFile)) fs.writeFileSync(reservationsFile, "[]");
if (!fs.existsSync(contactsFile)) fs.writeFileSync(contactsFile, "[]");

app.get("/", (req, res) => {
  res.send("Virtual Restaurant Backend Running 🚀");
});

// Reservations
app.post("/api/reservations", (req, res) => {
  try {
    const reservation = { ...req.body, id: Date.now(), createdAt: new Date().toISOString() };
    const data = JSON.parse(fs.readFileSync(reservationsFile, "utf8"));
    data.push(reservation);
    fs.writeFileSync(reservationsFile, JSON.stringify(data, null, 2));
    res.json({ success: true, message: "Table Reserved Successfully!" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

app.get("/api/reservations", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(reservationsFile, "utf8"));
    res.json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

app.delete("/api/reservations/:id", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(reservationsFile, "utf8"));
    const filtered = data.filter((r) => r.id !== parseInt(req.params.id));
    fs.writeFileSync(reservationsFile, JSON.stringify(filtered, null, 2));
    res.json({ success: true, message: "Reservation Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Contacts
app.post("/api/contacts", (req, res) => {
  try {
    const contact = { ...req.body, id: Date.now(), createdAt: new Date().toISOString() };
    const data = JSON.parse(fs.readFileSync(contactsFile, "utf8"));
    data.push(contact);
    fs.writeFileSync(contactsFile, JSON.stringify(data, null, 2));
    res.json({ success: true, message: "Message Sent Successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

app.get("/api/contacts", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(contactsFile, "utf8"));
    res.json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

app.delete("/api/contacts/:id", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(contactsFile, "utf8"));
    const filtered = data.filter((c) => c.id !== parseInt(req.params.id));
    fs.writeFileSync(contactsFile, JSON.stringify(filtered, null, 2));
    res.json({ success: true, message: "Contact Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const DB = './backend/db.json';

function readDB() {
    return JSON.parse(fs.readFileSync(DB));
}

function writeDB(data) {
    fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

// GET: Fetch data
app.get('/contacts', (req, res) => {
    const db = readDB();
    res.json(db.contacts);
});

// POST: Store data
app.post('/contacts', (req, res) => {
    const db = readDB();
    const newData = { id: Date.now(), ...req.body };
    db.contacts.push(newData);
    writeDB(db);
    res.json({ message: "Data saved successfully" });
});

// LOGIN API (basic validation)
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "1234") {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
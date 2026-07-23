const fs = require("fs");
const path = require("path");
const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// ==========================
// HOME
// ==========================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );

});

// ==========================
// GET ANNOUNCEMENT
// ==========================

app.get("/api/announcement", (req, res) => {

    const file = path.join(
        __dirname,
        "public",
        "data",
        "announcement.json"
    );

    const data = fs.readFileSync(file, "utf8");

    res.json(JSON.parse(data));

});

// ==========================
// SEND ANNOUNCEMENT
// ==========================

app.post("/api/announcement", (req, res) => {

    const file = path.join(
        __dirname,
        "public",
        "data",
        "announcement.json"
    );

    fs.writeFileSync(
        file,
        JSON.stringify(req.body, null, 2)
    );

    res.json({
        success:true
    });

});

// ==========================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log("");
    console.log("=================================");
    console.log("      NEXUS ALZ SERVER");
    console.log("=================================");
    console.log(`Running : http://localhost:${PORT}`);
    console.log("Status  : ONLINE");
    console.log("=================================");

});

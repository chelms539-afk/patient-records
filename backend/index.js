const express = require('express');
const cors = require('cors');
const db = require("./db");
const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Patient Records!");
});

app.get("/api/patients", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM patients");
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve patients"
        });
    }
});

app.get("/api/patients/:id", async (req, res) => {
    const id = Number(req.params.id);

    const [rows] = await db.execute(
        "SELECT * FROM patients WHERE id = ?", [id]
    );

    if (rows.length === 0) {
        return res.status(404).json({ message: "Patient not found" });
    }

    res.json(rows[0]);
});

app.post("/api/patients", async (req, res) => {
    const { name, age } = req.body;

    if (!name || !Number.isInteger(age) || age < 0) {
        return res.status(400).json({
            message: "Invalid patient data"
        });
    }

    const [result] = await db.execute(
        "INSERT INTO patients (name, age) VALUES (?, ?)",
        [name, age]
    );

    const newPatient = {
        id: result.insertId,
        name: name,
        age: age
    };

    res.status(201).json(newPatient);
});

app.put("/api/patients/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 100 ||
    !Number.isInteger(age) ||
    age < 0 ||
    age > 130
) {
        return res.status(400).json({
            message: "Invalid patient data"
        });
    }

    const [result] = await db.execute(
        "UPDATE patients SET name = ?, age = ? WHERE id = ?",
        [name, age, id]
    );

    if (result.affectedRows === 0) {
        return res.status(404).json({
            message: "Patient not found"
        });
    }

    res.json({ id, name, age });
});

app.delete("/api/patients/:id", async (req, res) => {
    const id = Number(req.params.id);

    const [result] = await db.execute(
        "DELETE FROM patients WHERE id = ?",
        [id]
    );

    if (result.affectedRows === 0) {
        return res.status(404).json({
            message: "Patient not found"
        });
    }

    res.json({ message: "Patient deleted successfully" });
});

app.use((error, req, res, next) => {
    console.error(error.code || error.name);

    res.status(500).json({
        message: "An internal server error occurred"
    });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});


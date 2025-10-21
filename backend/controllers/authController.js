const db = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

exports.register = (req, res) => {
  const { nombre, email, password } = req.body;
  const hashed = bcrypt.hashSync(password, 8);
  const sql =
    "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)";
  db.query(sql, [nombre, email, hashed, "admin"], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const token = jwt.sign(
      { id: result.insertId, email, rol: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    res.status(201).json({ message: "Usuario creado", token });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  const sql = "SELECT * FROM usuarios WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err || results.length === 0)
      return res.status(404).json({ error: "Usuario no encontrado" });

    const user = results[0];
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ error: "Contraseña incorrecta" });

    const token = jwt.sign(
      { id: user.id, email: user.email, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    res.json({ message: "Login exitoso", token });
  });
};

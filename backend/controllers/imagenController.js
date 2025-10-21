const db = require("../db");

exports.getImagenesPorProducto = (req, res) => {
  const { id } = req.params;
  db.query(
    "SELECT * FROM imagenes WHERE producto_id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
};

exports.crearImagen = (req, res) => {
  const { url, producto_id } = req.body;
  db.query(
    "INSERT INTO imagenes (url, producto_id) VALUES (?, ?)",
    [url, producto_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, url, producto_id });
    }
  );
};

exports.eliminarImagen = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM imagenes WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Imagen no encontrada" });
    res.json({ message: "Imagen eliminada" });
  });
};

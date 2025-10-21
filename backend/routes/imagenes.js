// backend/routes/imagenes.js
const express = require("express");
const router = express.Router();
const {
  getImagenesPorProducto,
  crearImagen,
  eliminarImagen,
} = require("../controllers/imagenController");
const auth = require("../middleware/auth");

/**
 * @openapi
 * /imagenes/producto/{id}:
 *   get:
 *     summary: Obtener imágenes de un producto
 *     tags: [Imagenes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de imágenes del producto
 *       404:
 *         description: Producto no encontrado
 */
router.get("/producto/:id", getImagenesPorProducto);

/**
 * @openapi
 * /imagenes:
 *   post:
 *     summary: Crear una nueva imagen (requiere autenticación)
 *     tags: [Imagenes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               url:
 *                 type: string
 *               productoId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Imagen creada correctamente
 *       400:
 *         description: Error en los datos proporcionados
 *       401:
 *         description: No autorizado
 */
router.post("/", auth, crearImagen);

/**
 * @openapi
 * /imagenes/{id}:
 *   delete:
 *     summary: Eliminar una imagen (requiere autenticación)
 *     tags: [Imagenes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la imagen a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Imagen eliminada correctamente
 *       404:
 *         description: Imagen no encontrada
 *       401:
 *
 *       401:
 *         description: No autorizado
 */
router.delete("/:id", auth, eliminarImagen);

module.exports = router;

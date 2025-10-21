// backend/routes/productos.js
const express = require("express");
const router = express.Router();
const {
  getProductos,
  getProductosPorCategoria,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("../controllers/productoController");
const auth = require("../middleware/auth");

/**
 * @openapi
 * /productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos con sus categorías
 */
router.get('/', getProductos);

/**
 * @openapi
 * /productos/categoria/{id}:
 *   get:
 *     summary: Obtener productos por categoría
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la categoría
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de productos de la categoría
 *       404:
 *         description: Categoría no encontrada
 */
router.get("/categoria/:id", getProductosPorCategoria);

/**
 * @openapi
 * /productos:
 *   post:
 *     summary: Crear un nuevo producto (requiere autenticación)
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               precio:
 *                 type: number
 *               categoria:
 *                 type: string
 *     responses:
 *       201:
 *         description: Producto creado correctamente
 *       400:
 *         description: Error en los datos proporcionados
 *       401:
 *         description: No autorizado
 */
router.post("/", auth, crearProducto);

/**
 * @openapi
 * /productos/{id}:
 *   put:
 *     summary: Actualizar un producto (requiere autenticación)
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto a actualizar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               precio:
 *                 type: number
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente
 *       404:
 *         description: Producto no encontrado
 *       401:
 *         description: No autorizado
 */
router.put("/:id", auth, actualizarProducto);

/**
 * @openapi
 * /productos/{id}:
 *   delete:
 *     summary: Eliminar un producto (requiere autenticación)
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente
 *       404:
 *         description: Producto no encontrado
 *       401:
 *         description: No autorizado
 */
router.delete("/:id", auth, eliminarProducto);

module.exports = router;

// backend/routes/categorias.js
const express = require('express');
const router = express.Router();
const { getCategorias, crearCategoria, eliminarCategoria } = require('../controllers/categoriaController');
const auth = require('../middleware/auth');

/**
 * @openapi
 * /categorias:
 *   get:
 *     summary: Obtener todas las categorías
 *     tags: [Categorias]
 *     responses:
 *       200:
 *         description: Lista de categorías
 */
router.get('/', getCategorias);

/**
 * @openapi
 * /categorias:
 *   post:
 *     summary: Crear una nueva categoría (requiere autenticación)
 *     tags: [Categorias]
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
 *     responses:
 *       201:
 *         description: Categoría creada correctamente
 *       400:
 *         description: Error en los datos proporcionados
 *       401:
 *         description: No autorizado
 */
router.post('/', auth, crearCategoria);

/**
 * @openapi
 * /categorias/{id}:
 *   delete:
 *     summary: Eliminar una categoría (requiere autenticación)
 *     tags: [Categorias]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la categoría a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Categoría eliminada correctamente
 *       404:
 *         description: Categoría no encontrada
 *       401:
 *         description: No autorizado
 */
router.delete('/:id', auth, eliminarCategoria);

module.exports = router;

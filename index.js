const express = require('express');

const app = express();

app.use(express.json());

const { createCategory, getCategories } = require('../controllers/categoryController');

const requireAuth = require('../middleware/requireAuth');
const requireRole = require('../middleware/requireRole');
const { categoryValidation } = require('../middleware/validation');

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Event category management
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Create a new category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Technology
 *               description:
 *                 type: string
 *                 example: Tech conferences and workshops
 *     responses:
 *       201:
 *         description: Category created successfully
 *       400:
 *         description: Bad request / Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 */
app.post(
  '/api/categories',
  requireAuth,
  requireRole('ADMIN'),
  categoryValidation,
  createCategory
);

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories retrieved successfully
 */
app.get('/api/categories', getCategories);

app.get('/', (req, res) => {
  res.json({ message: "API is working successfully!" });
});

module.exports = app;

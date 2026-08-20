const express = require('express');

// Controllers
const { createCategory, getCategories } = require('../controllers/categoryController');

// Middleware
const requireAuth = require('../middleware/requireAuth');
const requireRole = require('../middleware/requireRole');
const { categoryValidation } = require('../middleware/validation');

const router = express.Router();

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
router.post(
  '/',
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
router.get('/', getCategories);

module.exports = app;

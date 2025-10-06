import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// --- Маршрути для продуктів ---

// Отримати всі продукти
// GET /products
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.stack);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Створити новий продукт
// POST /products
router.post('/', async (req, res) => {
    try {
        const { name, price } = req.body;

        // Проста валідація
        if (!name || !price) {
            return res.status(400).json({ message: 'Name and price are required fields.' });
        }

        const newProduct = await pool.query(
            'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
            [name, price]
        );

        res.status(201).json(newProduct.rows[0]);
    } catch (err) {
        console.error(err.stack);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

export default router;
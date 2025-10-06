import express from 'express'
import cors from 'cors'
import pool from './db.js'
import productsRouter from './routes/products.js';

const startServer = ()=> {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Тестовий запит до БД для перевірки з'єднання
    pool.query('SELECT NOW()')
        .then(res => console.log('Database connection successful. Current time:', res.rows[0].now))
        .catch(err => {
            console.error('Database connection error:', err.stack);
            process.exit(1); // Зупиняємо процес, якщо не можемо підключитися до БД
        });

    app.get('/', (req, res) => {
        res.send('Hello, World!');
    });

    app.post('/', (req, res) => {
        console.log('Received data:', req.body);
        res.status(201).json({
            message: 'Data received successfully!',
            data: req.body,
        });
    });

    // Підключаємо роутер для продуктів
    app.use('/products', productsRouter);

    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Server running on ${port} port`));
}

startServer();

export default startServer;
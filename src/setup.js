import pool from './db.js';

const setupDatabase = async () => {
  console.log('Starting database setup...');

  try {
    // Видаляємо таблицю, якщо вона вже існує, для чистого перезапуску
    await pool.query('DROP TABLE IF EXISTS products;');
    console.log('Table "products" dropped (if it existed).');

    // Створюємо таблицю products
    await pool.query(`
      CREATE TABLE products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL
      );
    `);
    console.log('Successfully created "products" table.');
  } catch (err) {
    console.error('Error during database setup:', err.stack);
  } finally {
    // Закриваємо з'єднання з базою даних
    await pool.end();
    console.log('Database setup finished. Connection pool closed.');
  }
};

setupDatabase();
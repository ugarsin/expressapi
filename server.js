const express = require('express');
const dotenv = require('dotenv');
const app = express();
const { sql, poolPromise, dbconfig } = require("./db.js"); // adjust path if needed
const port = process.env.PORT || 3000;
const usersFile = require('./routes/users/users');
// const booksFile = require('./routes/books/books');
// const authorsFile = require('./routes/authors/authors');

app.use(express.json());
app.use('/users', usersFile);
// app.use('/books', booksFile);
// app.use('/authors', authorsFile);

app.get('/authors', async (req, res) => {
  try {
    let pool = await poolPromise;
    let result = await pool.request().query("SELECT TOP 5 * FROM Authors");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});
app.get('/books', async (req, res) => {
  try {
    let pool = await poolPromise;
    let result = await pool.request().query("SELECT TOP 5 * FROM Books");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

app.get('/booksauthors', async (req, res) => {
  try {
    let pool = await poolPromise;
    let result = await pool.request().query("SELECT TOP 5 * FROM BooksAuthors");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});
// // Test route
// app.get('/', async (req, res) => {
//     try {
//         let pool = await sql.connect(config);
//         let result = await pool.request().query("SELECT TOP 5 * FROM Users"); 
//         res.json(result.recordset);
//     } catch (err) {
//         console.error("❌ SQL error:", err);

//         //========================================================
//  // Dump everything, even hidden props
//     console.error("🔎 JSON stringify:", JSON.stringify(err, Object.getOwnPropertyNames(err), 2));

//     if (err.originalError) {
//         console.error("🔎 originalError:");
//         console.dir(err.originalError, { depth: null, colors: true });
//     }
//     if (err.info) {
//         console.error("🔎 info:");
//         console.dir(err.info, { depth: null, colors: true });
//     }
//         //========================================================

//         res.status(500).send("Database error");
//     }
// });

app.listen(
    port, 
    () => {
        console.log(`✅ Server running on http://localhost:${port} ${process.env.NODE_ENV} mode`);
    }
);

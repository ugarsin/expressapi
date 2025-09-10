const users = require('express').Router();
const jwt = require("jsonwebtoken");
const { sql, poolPromise, dbconfig } = require("../../db.js"); // adjust path if needed

const cryptoFile = require('../../helpers/crypto/crypto.js');
const { MAX } = require('mssql');

users.post('/register', async (req, res) => {
    const { email, name, passWord } = req.body;
    if (!email || !passWord) {
      return res.status(400).json({ message: "Email and password required" });
    }

    try {
      const {hash, salt} = cryptoFile.hashPassword(passWord);
      const tvp = new sql.Table(); 

      tvp.columns.add("Email", sql.NVarChar(MAX));
      tvp.columns.add("Name", sql.NVarChar(MAX));
      tvp.columns.add("PasswordHash", sql.NVarChar(MAX));
      tvp.columns.add("PasswordSalt", sql.NVarChar(MAX));
      tvp.rows.add(email, name, hash, salt);

      let pool = await poolPromise;
      let result = await pool
        .request()
        .input("RegisterUserDto", tvp)
        .execute("AddUser");
      res.status(200).json({"Email": email, "Name": name, "hash": hash, "salt": salt});
    } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
    }
});

users.post('/login', async (req, res) => {
    const { email, passWord } = req.body;
    if (!email || !passWord) {
      return res
        .status(400)
        .json({ message: "Invalid login" });
    }

    try {
      let pool = await poolPromise;
      let result = await pool
          .request()
          .input("Email", sql.NVarChar, email)
          .query(`SELECT TOP 1 * FROM Users WHERE Email=@Email`);

      console.log(result);
      const user = result[0];
      if (!result) {
        return res.status(400).json({ message: "User not found" });
      }

      // console.log(user);
      console.log(result.PasswordHash);
      console.log("crypto="+cryptoFile.verifyPassword(passWord, result.PasswordHash, result.PasswordSalt));
      if (email == email) // && cryptoFile.verifyPassword(passWord, user.PasswordHash, user.PasswordSalt))
      {
        return res
          .status(200)
          .json({"Email": email, "Name": user.Name, "jwt": crypto.jwt(user)});
      }
      else {
        return res
          .status(400)
          .json({message: "Invalid login"});
      }

      const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

      res
        .status(200)
        .json({"Email": email, "Name": name, "jwt": jwt});

        const verify = cryptoFile.verifyPassword(req.passWord, storedHash, storedSalt);

    } catch (err) {
      console.error("❌ SQL error:", err);
      res.status(500).send("Database error");
    }
});

users.get('/', async (req, res) => {
  try {
    let pool = await poolPromise;
    let result = await pool
        .request()
        .query("SELECT * FROM Users");
    res
        .status(200)
        .json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

users.get('/:id', async (req, res) => {
  try {
    let pool = await poolPromise;
    let result = await pool
        .request()
        .query(`SELECT * FROM Users WHERE Id=${req.params.id}`);
    res
        .status(200)
        .json(result.recordset);
  } catch (err) {
    console.error("❌ SQL error:", err);
    res.status(500).send("Database error");
  }
});

module.exports = users
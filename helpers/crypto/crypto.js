const crypto = require("crypto");
const iterations = 100000; // higher = more secure but slower
const keylen = 32;         // length of derived key
const digest = "sha256";   // hashing algorithm

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keylen, digest);

  return {
    salt: salt.toString("hex"),
    hash: hash.toString("hex"),
    iterations,
    keylen,
    digest
  };
}

function verifyPassword(password, storedHash, storedSalt) {
  const saltBuf = Buffer.from(storedSalt, "hex");
  const hashBuf = Buffer.from(storedHash, "hex");

  const derivedHash = crypto.pbkdf2Sync(password, saltBuf, iterations, keylen, digest);

  return crypto.timingSafeEqual(hashBuf, derivedHash); // ✅ constant time compare
}

function jwt(user)
{
  console.log(user.PasswordHash);
  console.log(user.Email);

  return json({test: 1, test2: 2});
}

module.exports = { hashPassword, verifyPassword, jwt }
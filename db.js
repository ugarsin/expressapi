// db.js
const sql = require("mssql");
// const sql = require("mssql/msnodesqlv8");
const dotenv = require("dotenv");
dotenv.config({ path: './config/config.env' });

// const dbconfig = {
//   connectionString: `Driver={${process.env.DB_DRIVER}};Server=${process.env.DB_SERVER};Database=${process.env.DB_NAME};Trusted_Connection=Yes;`
// //   server: process.env.DB_SERVER,   // e.g. "HOME-DESKTOP-2" or "."
// //   database: process.env.DB_NAME,   // e.g. "DatingApp"
// //   driver: "mssql/msnodesqlv8",
// //   options: {
// //     trustedConnection: true
// //   }
// };

// // let poolPromise = sql.connect(dbconfig);
const dbconfig = {
  user: "sa",
  password: "Strongpassword_!@",
  server: process.env.DB_SERVER,      // e.g. "HOME-DESKTOP-2" or "."
  database: process.env.DB_NAME,      // e.g. "DatingApp"
  driver: "mssql",
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  }
};

// const dbconfig = {
//   connectionString: `Driver={ODBC Driver 17 for SQL Server};Server=${process.env.DB_SERVER};Database=${process.env.DB_NAME};Trusted_Connection=Yes;`
// };

const poolPromise = new sql.ConnectionPool(dbconfig)
  .connect()
  .then(pool => {
    console.log("✅ SQL Server connected");
    return pool;
  })
  .catch(err => {
    console.error("❌ Database connection failed:", JSON.stringify(err, null, 2));
    if (err.originalError) {
        console.error("🔍 Original error:", JSON.stringify(err.originalError, null, 2));
    }
    throw err;

    // console.error("❌ Database connection failed:", err.message, err); 
    // throw err;

    // console.error("❌ Database connection failed:", err);
    // throw err;
  });

module.exports = {
  sql,
  poolPromise,
  dbconfig
};

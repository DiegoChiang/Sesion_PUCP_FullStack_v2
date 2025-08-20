import _mysql from "mysql2";

const pool = _mysql.createPool({
  host: "localhost", //127.0.0.1
  user: "root",
  password: "root",
  database: "bdprueba",
  waitForConnections: true,
  connectionLimit: 2,
  queueLimit: 0,
});

export default pool;
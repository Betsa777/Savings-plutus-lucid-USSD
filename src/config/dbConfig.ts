import mysql, { PoolOptions } from "mysql2";

const access: PoolOptions = {
  host: "localhost",
  user: "root",
  database: "wallet",
  password: "",
};

export const db = mysql.createPool(access);
export function testDbConncetion() {
  db.getConnection((err, connection) => {
    if (err)
      console.log("Erreur de connexion à la base de données.", err.message);
    else {
      console.log("Connecté à la base de données.");
      connection.release();
    }
  });
}

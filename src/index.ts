import express, { urlencoded, json } from "express";
import "dotenv/config.js";
import { testDbConncetion } from "./config/dbConfig";
import { ussdRouter } from "./routes/index.js";
const app = express();
const port: number = 3000;

app.use(urlencoded({ extended: true }));
app.use(json());
app.use(ussdRouter);
//app.use(router)
testDbConncetion();
//connectWithApecNode()
//main()
app.listen(port, () => {
  console.log("Le serveur est lancé sur l'url http://localhost:3000");
});

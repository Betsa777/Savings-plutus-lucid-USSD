import { Request, Response } from "express";
import { addUser } from "./ussdFonctions/user/addUser.js";
import { depositCrypto } from "./ussdFonctions/user/deposit.js";
import { consult } from "./ussdFonctions/user/balance.js";
import { withdrawCrypto } from "./ussdFonctions/user/withdraw.js";

//fonction principale pour gérer les requêtes ussd
/**
 *
 * @param req requêtes de l'utilsateur
 * @param res reponses renvoyées à l'utilisateur
 */
export async function ussdRequest(req: Request, res: Response) {
  let { sessionId, serviceCode, phoneNumber, text } = req.body;

  let response = "";
  if (text === "") {
    response += "CON 1. Subscribe\n";
    response += "2. My address\n";
    response += "3. Deposit\n";
    response += "4. Withdraw\n";

    // response += `5. Vendre ses parts\n`
  } else {
    let textArray: Array<string> = text.split("*");

    switch (textArray[0]) {
      case "1":
        response += await addUser(textArray, response, phoneNumber);
        break;
      case "2":
        response += await consult(textArray, response, phoneNumber, "Address");
        break;
      case "3":
        response += await depositCrypto(textArray, response, phoneNumber);
        break;
      case "4":
        response += await withdrawCrypto(textArray, response, phoneNumber);
        break;

    }
  }

  if (!res.headersSent) {
    res.set("Content-Type: text/plain");
    res.send(response);
  }
}

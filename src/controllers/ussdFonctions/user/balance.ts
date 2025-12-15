import { getUserInfos } from "../../../../src/config/ussdFonctions/user.js";
import {
  getAdaBalance,
  getDateAndHour,
} from "../../../../src/controllers/utils/utils.js";
import { sendSMS } from "../../../../src/SMS/sendSMS.js";

/**
 * @notice Cette fonction permet de consulter le solde mobile money ou blockchain
 * de l'utilisateur
 */
export async function consult(
  textArray: Array<string>,
  response: string,
  phoneNumber: string,
  consultOptions: ConsultOptions,
): Promise<string> {
  if (textArray.length === 1) {
    try {
      const result = await getUserInfos(phoneNumber);
      if (typeof result === "string") response += `END ${result}`;
      else {
        if (consultOptions === "MobileMoney") {
          response += `END Votre solde est de ${result.data.solde}FCFA.`;
          await sendSMS(
            phoneNumber,
            `Votre solde est de ${result.data.solde}FCFA.
                                   Date et heure: ${getDateAndHour()}`,
          );
        } else if (consultOptions === "Blockchain") {
          const userAdaBalance = await getAdaBalance(result.data.addr);
          response += `END Vous avez ${userAdaBalance} ada`;
          await sendSMS(
            phoneNumber,
            `Vous avez ${userAdaBalance} Ada.
             Date et heure: ${getDateAndHour()}`,
          );
        } else {
          response += `END Your address is ${result.data.addr}`;
          await sendSMS(
            phoneNumber,
            `Your address is ${result.data.addr}.
             Date et heure: ${getDateAndHour()}`,
          );
        }
      }
    } catch (err) {
      console.log(err);
      response += `END ${err}`;
    }
  }
  return response;
}

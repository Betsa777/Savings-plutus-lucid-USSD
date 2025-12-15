import { getUserInfos } from "../../../config/ussdFonctions/user.js";
import {
  getAdaBalance,
  getDateAndHour,
  deposit,
} from "../../utils/utils.js";
import { sendSMS } from "../../../SMS/sendSMS.js";

/**
 * @notice This function allows sending cryptocurrency from one address to another
 */
const MAX_AMOUNT = 1_000;
export async function depositCrypto(
  textArray: Array<string>,
  response: string,
  phoneNumber: string,
): Promise<string> {
  if (textArray.length === 1) {
    try {
      const result = await getUserInfos(phoneNumber);
      if (typeof result === "string") {
        response += `END ${result}`;
      } else {
        const userAdaBalance = await getAdaBalance(result.data.addr);
        response += `CON You have ${userAdaBalance} ADA.\nEnter the deposit amount (maximum ${MAX_AMOUNT} ADA):`;
      }
    } catch (err) {
      console.error("Error fetching user info:", err);
      response += `END Unable to retrieve your account information. Please try again later.`;
    }
  } else if (textArray.length === 2) {
    const adaAmount: number = Number(textArray[1]);

    // Validate amount input
    if (isNaN(adaAmount) || adaAmount <= 0) {
      response += `END Please enter a valid amount (positive number).`;
      return response;
    }

    if (adaAmount > MAX_AMOUNT) {
      response += `END Maximum deposit amount is ${MAX_AMOUNT} ADA. Please enter a smaller amount.`;
      return response;
    }

    response += `END Your deposit request has been submitted. You will receive an SMS confirmation shortly.`;

    try {
      const result = await getUserInfos(phoneNumber);

      if (typeof result === "string") {
        // User info retrieval failed
        await sendSMS(
          phoneNumber,
          `Unable to process your deposit: ${result}. Please try again later.\nDate and time: ${getDateAndHour()}`,
        );
      } else {
        const userAdaBalance = await getAdaBalance(result.data.addr);


        // Check if user has sufficient balance
        if (adaAmount > userAdaBalance) {
          await sendSMS(
            phoneNumber,
            `Insufficient balance. You have ${Number(userAdaBalance)} ADA but requested ${adaAmount} ADA.\nDate and time: ${getDateAndHour()}`,
          );
        } else {
          try {
            // Process the deposit
            const txHash = await deposit(result.data.seed, adaAmount);
            const first20Charac = txHash.substring(0, 20); // 20 caractères
            const second20Charac = txHash.substring(20, 40); // 20 caractères
            const third20Charac = txHash.substring(40, 60); // 20 caractères
            const last4Charac = txHash.substring(60); // 4 caractères
            await sendSMS(
              phoneNumber,
              `Your deposit of ${adaAmount} ADA has been processed successfully. Transaction ID: 
              ${first20Charac} ${second20Charac} ${third20Charac} ${last4Charac}. 
              Date and time: ${getDateAndHour()}`,
            );
          } catch (depositError) {
            console.error("Deposit processing error:", depositError);
            await sendSMS(
              phoneNumber,
              `Failed to process your deposit. Please try again later.\nDate and time: ${getDateAndHour()}`,
            );
          }
        }
      }
    } catch (error) {
      console.error("Error in sendCrypto function:", error);
      await sendSMS(
        phoneNumber,
        `An error occurred while processing your request. Please contact support.\nDate and time: ${getDateAndHour()}`,
      );
    }
  }

  return response;
}
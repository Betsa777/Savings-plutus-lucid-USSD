import { getDateAndHour } from "../../../../src/controllers/utils/utils.js";
import { addUserDB } from "../../../../src/config/ussdFonctions/user.js";
import { generateSeedAndAddr } from "../../../../src/smarts_functions/addressGenerator.js";
import { sendSMS } from "../../../../src/SMS/sendSMS.js";

/**
 * @notice This function handles the USSD logic for adding a new user
 * @param textArray User input array from USSD session
 * @param response USSD response string
 * @param phoneNumber User's phone number
 */
export async function addUser(
  textArray: Array<string>,
  response: string,
  phoneNumber: string,
) {
  if (textArray.length === 1) {
    response += "CON Enter your last name";
  } else if (textArray.length === 2) {
    const lastName: string = textArray[1];
    if (lastName.length < 3) {
      response += "END The last name must have at least 3 letters.";
    } else {
      response += "CON Enter your first name";
    }
  } else if (textArray.length === 3) {
    const firstName: string = textArray[2];
    if (firstName.length < 3) {
      response += "END The first name must have at least 3 letters.";
      return;
    }
    response += "CON Enter your PIN code (4 digits)";
  } else if (textArray.length === 4) {
    const pinCode = textArray[3];
    if (isNaN(Number(pinCode)) || pinCode.length !== 4) {
      response += "END Invalid PIN code. Please enter exactly 4 digits.";
      return;
    }

    const lastName: string = textArray[1];
    const firstName: string = textArray[2];

    try {
      const { seed, addr } = await generateSeedAndAddr();
      const result = await addUserDB(
        addr,
        seed,
        lastName,
        firstName,
        phoneNumber,
        pinCode,
      );

      if (typeof result === "string" && result !== "") {
        response += `END ${result}`;
      } else {
        response += "END Registration successful!";
        await sendSMS(
          phoneNumber,
          `Your registration has been completed successfully.\nYour wallet address is: ${addr}\nDate and time: ${getDateAndHour()}`,
        );
      }
    } catch (err) {
      console.error("Error in addUser function:", err);
      response += "END An error occurred during registration. Please try again later.";
    }
  }

  return response;
}
import { getUserInfos } from "../../../config/ussdFonctions/user.js";
import {
    getDateAndHour,
    withdraw,
} from "../../utils/utils.js";
import { sendSMS } from "../../../SMS/sendSMS.js";

/**
 * @notice This function allows sending cryptocurrency from one address to another
 */
const MAX_AMOUNT = 1_000;
export async function withdrawCrypto(
    textArray: Array<string>,
    response: string,
    phoneNumber: string,
): Promise<string> {
    if (textArray.length === 1) {
        try {
            const result = await getUserInfos(phoneNumber);
            const txHash = await withdraw(result.data.seed);
            response += `END Your withdraw request has been submitted. You will receive an SMS confirmation shortly.`;
            if (!txHash) {
                await sendSMS(
                    phoneNumber,
                    `The script execution failed. \nDate and time: ${getDateAndHour()}`,
                );
            } else

                await sendSMS(
                    phoneNumber,
                    `Your withdraw has been processed successfully.\nTransaction ID: ${txHash}\nDate and time: ${getDateAndHour()}`,
                );

        } catch (err) {
            console.error("Error fetching user info:", err);
            response += `END Unable to retrieve your account information.Please try again later.`;
        }
    }

    return response;
}
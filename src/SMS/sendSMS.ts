import { africasTalking } from './africaTalkingCredentials';

export async function sendSMS(to: string, message: string) {
    const sms = africasTalking.SMS;

    const options: any = {
        to: [to],
        message: message,
    };

    try {
        const response = await sms.send(options);
        console.log(response);
    } catch (error) {
        console.error(error);
    }
}

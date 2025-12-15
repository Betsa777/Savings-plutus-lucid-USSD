import "dotenv/config.js"
import AfricasTalking from 'africastalking';

const AFRICA_TALKING_API_KEY = process.env.AFRICA_TALKING_API_KEY
if (!AFRICA_TALKING_API_KEY)
    throw new Error("Africas talking key is undefined")

export const africasTalking = AfricasTalking({
    apiKey: AFRICA_TALKING_API_KEY,       // use your sandbox or live API key here
    username: 'sandbox',    // use 'sandbox' for testing or your Africa's Talking username
});

//module.exports = africasTalking;
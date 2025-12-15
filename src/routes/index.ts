import { Router } from "express";
import { ussdRequest } from "../../src/controllers/ussdController.js";
const ussdRouter = Router();


ussdRouter.post("/ussd", ussdRequest);

export { ussdRouter };

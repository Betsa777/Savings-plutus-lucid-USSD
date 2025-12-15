import "dotenv/config.js";
import { Lucid, Blockfrost } from "lucid-cardano";
const PROJECT_ID = process.env.PROJECT_ID;
if (!PROJECT_ID) throw new Error("PROJECT_ID undefined");

export const lucid = await Lucid.new(
  new Blockfrost("https://cardano-preprod.blockfrost.io/api/v0", PROJECT_ID),
  "Preprod",
);

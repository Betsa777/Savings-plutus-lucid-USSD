import { lucid } from "./connect.js";

/**
 * @notice Cette fonction permet de créer un compte blockchain et retourner son adresse
 * @returns address qui correspond à une nouvelle adresse blcockhain générée
 */
export async function generateSeedAndAddr(): Promise<{
  seed: string;
  addr: string;
}> {
  const seed = lucid.utils.generateSeedPhrase();
  const addr = await lucid.selectWalletFromSeed(seed).wallet.address();
  return { seed, addr };
}

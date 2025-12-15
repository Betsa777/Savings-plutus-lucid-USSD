import { lucid } from "../../../src/smarts_functions/connect.js";
import { Constr, Data } from "lucid-cardano";
import validatorCbor from "../../cbor.json"
import "dotenv/config";
import axios from "axios";
export function getDateAndHour(): string {
  return new Date().toLocaleString();
}
async function getValidator() {

  const validator = {
    type: "PlutusV2",
    script: validatorCbor.cborHex
  }
  const validatorAddress = lucid.utils.validatorToAddress(validator)
  return { validator, validatorAddress }
}
/**
 *
 * @param addr adresse blockchain de l'utilisateur
 * @returns le montant d'Ada à cette adresse
 */
export async function getAdaBalance(addr: string) {
  const utxos = await lucid.utxosAt(addr);
  const lovelace = utxos.reduce((sum, utxo) => {
    const lovelace = BigInt(utxo.assets["lovelace"] ?? 0n);
    return sum + lovelace;
  }, 0n);
  const adaBalance = lovelace / 1_000_000n;
  return adaBalance;
}

/**
 *
 * @param seedPhrase
 * @param adaAmount
 * @returns txHash || errorMessage
 */
export async function deposit(
  seedPhrase: string,
  adaAmount: number,
): Promise<string> {
  try {
    lucid.selectWalletFromSeed(seedPhrase);
    const lovelaceAmount = BigInt(adaAmount) * 1_000_000n;
    const lockedTime = new Date().getTime() + (5 * 60 * 1000) // lock this amount for 5 minutes
    const utxos = await lucid.wallet.getUtxos()
    const walletAddress = await lucid.wallet.address();

    const addressDetails = lucid.utils.getAddressDetails(walletAddress)
    const pkh = addressDetails?.paymentCredential?.hash
    if (!pkh) throw new Error("Pkh undefined")
    const { validator, validatorAddress } = await getValidator()
    console.log("address details", pkh)
    const datum = new Constr(0, [
      lovelaceAmount,
      pkh,
      BigInt(lockedTime)
    ])
    const tx = await lucid
      .newTx()
      .collectFrom(utxos)
      .payToContract(
        validatorAddress,
        {
          inline: Data.to(datum)
        },
        {
          lovelace: lovelaceAmount
        }
      )
      .complete()

    const signedTx = await tx.sign().complete()
    const txHash = await signedTx.submit()
    console.log("txHash is ", txHash)
    return txHash;
  } catch (err) {
    console.log(err);
    return "Une erreur s'est produit. Veuillez reassayer plus tard.";
  }
}

export async function withdraw(seedPhrase: string) {
  lucid.selectWalletFromSeed(seedPhrase);
  const { validator, validatorAddress } = await getValidator()
  const scriptUtxos = await lucid.utxosAt(validatorAddress)
  const walletAddress = await lucid.wallet.address();
  const addressDetails = lucid.utils.getAddressDetails(walletAddress)
  const pkh = addressDetails?.paymentCredential?.hash
  if (!pkh) throw new Error("Pkh undefined")
  let gooScriptUtxo = null
  let goodDatum = null
  for (let utxo of scriptUtxos) {
    //@ts-ignore
    let datum = utxo.datum
    //@ts-ignore
    let decodedDatum = Data.from(datum)
    console.log({ decodedDatum })
    //@ts-ignore
    if (decodedDatum.fields[1] === pkh) {
      gooScriptUtxo = utxo
      //@ts-ignore
      goodDatum = decodedDatum.fields
    }

  }
  if (gooScriptUtxo === null) {
    return "Deposit first"
  }
  console.log({ gooScriptUtxo });
  console.log("time to withdraw", new Date(Number(goodDatum[2])).toLocaleString())

  const utxos = await lucid.wallet.getUtxos()
  const redeemer = Data.to(
    new Constr(0, [
      pkh
    ])
  )
  try {
    const tx = await lucid
      .newTx()
      .collectFrom(utxos)
      .collectFrom([gooScriptUtxo], redeemer)
      .payToAddress(
        walletAddress,
        {
          lovelace: BigInt(goodDatum[0])
        }
      )
      .validFrom(Number(goodDatum[2]))
      .addSignerKey(pkh)
      .attachSpendingValidator(validator)
      .complete()

    console.log({ tx })
    const signedTx = await tx.sign().complete()
    const txHash = await signedTx.submit()
    console.log("txHash is ", txHash)
    return txHash;
  } catch (error) {
    console.log({ error });

  }
}

// getAdaAmountInXOF(20);

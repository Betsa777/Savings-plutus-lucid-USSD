import { db } from "../dbConfig.js";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

async function verifyUser(numero: string) {
  numero = numero.trim();
  const sqlQuery: string = `SELECT numero FROM user where numero = ? `;
  return new Promise((resolve, reject) => {
    db.query(sqlQuery, [numero], (err, row: [any]) => {
      if (err) reject(err);
      else {
        if (row.length > 0) resolve(true);
        else resolve(false);
      }
    });
  });
}
/**
 *
 * @notice Cette fonction permet d'ajouter une entreprise dans la base de données
 * @param idEnt Adresse blockchain de l'entreprise
 * @param nom nom de l'entreprise
 * @param idFond adresse blockchain du fondateur de l'entreprise(APEC)
 * @param callback
 */
export async function addUserDB(
  addr: string,
  seed: string,
  nom: string,
  prenom: string,
  numero: string,
  code: string,
) {
  try {
    const isPresent = await verifyUser(numero);
    if (isPresent) return "Vous êtes deja inscrit.";
    else {
      const sqlQuery: string = `INSERT INTO user(id_user,addr,seed,nom,prenom,numero,code)
                                          VALUES(?,?,?,?,?,?,?)`;
      const id_user = uuidv4();
      console.log({ id_user });
      addr = addr.trim();
      seed = seed.trim();
      nom = nom.trim();
      prenom = prenom.trim();
      code = code.trim();
      code = hashPassword(code);
      return new Promise((resolve, reject) => {
        db.query(
          sqlQuery,
          [id_user, addr, seed, nom, prenom, numero, code],
          (err) => {
            if (err) {
              console.log(err);
              reject({
                addSucceed: false,
                addMsg:
                  "Une erreur est survenue. Veuillez reassayer plus tard.",
              });
            } else resolve(true);
          },
        );
      });
    }
  } catch (err) {
    console.log(err);
    return "Une erreur est survenue. Veuillez reassayer plus tard.";
  }
}
// /**
//  *
//  * @notice Cette fonction permet de récuperer une entreprise à partir de son adresse blockchain
//  * @param enterpriseAddress L'adresses de l'entreprise
//  * @param callback
//  */
// async function getOneEnterprise(
//   enterpriseAddress: string,
//   callback: (success: boolean, data?: string | enterpriseInfos) => void,
// ) {
//   const sqlQuery = `SELECT idEnt,nom FROM entreprise WHERE idEnt = ?`;
//   db.query(sqlQuery, [enterpriseAddress], (err, row: Array<any>) => {
//     if (err) {
//       console.log(err);
//       callback(false, "Une erreur est survenue. Veuillez reassayer plus tard.");
//     } else {
//       if (row.length > 0) callback(true, row[0]);
//       else callback(false, "Cette entreprise n'existe pas.");
//     }
//   });
// }
// /**
//  *
//  * @notcie Cette fonction permet de recupérer toutes les entreprises
//  */
// export async function getAllEnterprises(): Promise<{
//   success: boolean;
//   data: string | enterpriseInfos[];
// }> {
//   const sqlQuery = `SELECT idEnt,nom FROM entreprise`;
//   return new Promise((resolve, reject) => {
//     db.query(sqlQuery, [], (err, row: Array<any>) => {
//       if (err) {
//         console.log(err);
//         reject({
//           success: false,
//           data: "Une erreur est survenue. Veuillez reassayer plus tard.",
//         });
//       } else {
//         if (row.length > 0) resolve({ success: true, data: row });
//         else
//           resolve({
//             success: false,
//             data: "Il n'ya aucune entreprise pour le moment.",
//           });
//       }
//     });
//   });
// }
//
/**
 * @notice Cette fonction permet d'augmenter le solde d'un numero
 * @param numero numero de telephone du souscripteur
 * @param montant le montant à ajouter à son solde
 * @param option Option choisi soit increase pour l'augmentation du solde ou decrease pour
 * soustraire du compte
 * @param solde ce paramètre n'est utilisé que si le solde pour l'opération est insuffisant
 * @param callback
 */
export async function modifyBalance(
  numero: string,
  montant: number,
  option: modifyBalanceOptions,
): Promise<string | errorType | successSoldeType> {
  try {
    const result = await verifyUser(numero);
    if (!result) return "Vous n'êtes pas inscrit";
    else {
      const selectSql: string = `SELECT solde from user where numero = ?`;
      console.log({ selectSql });
      return new Promise((resolve, reject) => {
        db.query(selectSql, [numero], (err: any, row: any) => {
          if (err) {
            console.log(err);
            reject("Une erreur est survenue. Veuillez reassayer plus tard.");
          } else {
            let solde: number;
            if (option === "increase") {
              console.log("le solde est ", row[0].solde);
              solde = row[0].solde;
              solde += montant;
            } else {
              solde = row[0].solde;
              solde -= montant;
              console.log("le solde est ", row[0].solde);
              if (solde < 0) {
                resolve({
                  success: false,
                  msg: `Votre solde est insuffisant pour effectuer
                             effectuer cette opération.`,
                });
                return;
              }
            }
            const sqlQuery: string = `UPDATE user SET solde = ? WHERE numero = ?`;
            db.query(sqlQuery, [solde, numero], (err) => {
              if (err) {
                reject(
                  "Une erreur est survenue. Veuillez reassayer plus tard.",
                );
              } else resolve({ success: true, solde: solde });
            });
          }
        });
      });
    }
  } catch (err) {
    console.log(err);
    return "Une erreur est survenue. Veuillez reassayer plus tard";
  }
}

/**
 *
 * @param numero
 * @param callback
 */
export async function getUserInfos(numero: string) {
  try {
    const result = await verifyUser(numero);
    if (!result) return "Veuillez vous inscrire avant de consulter le solde.";
    const sqlQuery: string = `SELECT solde,addr,seed from user where numero = ?`;
    return new Promise((resolve, reject) => {
      db.query(sqlQuery, [numero], (err: any, row: any[]) => {
        if (err) {
          console.log(err);
          reject("Une erreur est survenue. Veuillez reassayer plus tard.");
        } else {
          console.log(row[0]);
          resolve({
            success: true,
            data: row[0],
          });
        }
      });
    });
  } catch (err) {
    console.log(err);
    return "Une erreur est survenue. Veuillez reassayer plus tard.";
  }
}

function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10);
}

function compareHash(password: string, passwordHash: string): Boolean {
  return bcrypt.compareSync(password, passwordHash);
}

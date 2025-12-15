type modifyBalanceOptions = "increase" | "decrease";

type errorType = { success: Boolean; msg: string };
type successSoldeType = { success: boolean; solde: number };

type UserInfos = {
  addr: string;
  seed: string;
  solde: number;
};

type ConsultOptions = "MobileMoney" | "Blockchain" | "Address";

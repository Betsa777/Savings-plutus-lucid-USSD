# 📘 README – Cardano Deposit Smart Contract + USSD Integration

This project combines a **Cardano smart contract (Plutus V2)** with a **USSD application (Node.js / Express)** to allow users to interact with the blockchain using basic mobile phones.

---

## 🧠 1. Overview

The goal of this project is to enable:

* **Depositing ADA** into a Cardano smart contract
* **Conditional withdrawal** of funds
* **USSD-based interaction** (Africa’s Talking)
* **User management via MySQL**

The smart contract acts as a **secure time-locked vault**, while USSD provides a simple and accessible user interface.

---

## 🔐 2. Plutus Smart Contract – `Dep.hs`

### 🎯 Purpose of the Smart Contract

The smart contract allows:

* Locking a specific amount of ADA
* Until a given timestamp (`unlockTime`)
* For a specific beneficiary (`signer`)

Funds can be withdrawn **only if all conditions are met**.

---

### 📦 Datum Structure

```haskell
data DDatum = DDatum
  { amount     :: Integer      -- Minimum amount to receive (in lovelace)
  , signer     :: PubKeyHash   -- Authorized beneficiary
  , unlockTime :: POSIXTime    -- Deadline before which withdrawal is allowed
  }
```

👉 The **Datum represents the on-chain state of the contract**.

---

### 🔑 Redeemer

```haskell
data WRedeemer = WRedeemer PubKeyHash
```

👉 The **Redeemer identifies the withdrawal requester**.

---

### ✅ Validation Rules

The validator enforces the following checks:

1. **Valid signature**

   * The transaction must be signed by `withdrawerPKH`

2. **Time constraint (`unlockTime`)**

   * The transaction must be submitted **before** the deadline

3. **Correct amount**

   * At least `amount` ADA must be transferred

4. **Correct recipient**

   * Funds must be sent to the `signer` address

5. **No continuing script output**

   * The script must not lock funds again

```haskell
txSign && goodFunds && timeValid && scriptOutput
```

👉 If any condition fails, the transaction is rejected **on-chain**.

---

### 🏗️ Script Compilation

```haskell
getCbor :: IO ()
getCbor = writeValidatorToFile "./assets/dep.plutus" validatorScript
```

The generated `.plutus` file is used off-chain to build transactions.

---

## 📲 3. USSD Integration (Node.js)

### 📌 Role of USSD

USSD allows users without smartphones to:

* Register
* Check their address
* Deposit funds
* Withdraw funds

---

### 🧭 Main USSD Menu

```text
1. Subscribe
2. My address
3. Deposit
4. Withdraw
```

Each option triggers a specific backend function.

---

### 🧩 Core File – `ussdRequest.ts`

```ts
export async function ussdRequest(req: Request, res: Response) {
  let { phoneNumber, text } = req.body;

  if (text === "") {
    response += "CON 1. Subscribe\n2. My address\n3. Deposit\n4. Withdraw\n";
  } else {
    let textArray = text.split("*");
    switch (textArray[0]) {
      case "1": return addUser(...);
      case "2": return consult(...);
      case "3": return depositCrypto(...);
      case "4": return withdrawCrypto(...);
    }
  }
}
```

👉 USSD input is processed as a **decision tree**.

---

## 🗄️ 4. MySQL Database

### 📌 Usage

The database stores:

* Phone numbers
* Cardano addresses
* Deposit history
* Withdrawal history

---

### ⚙️ Database Requirements

* **XAMPP installed**
* MySQL running

#### Steps:

1. Start XAMPP
2. Start MySQL
3. Import the provided `.sql` file

---

## 🛠️ 5. Technical Requirements

Before running the project, make sure you have:

* ✅ **Node.js** (>= 18)
* ✅ **XAMPP** (MySQL)
* ✅ **Git**
* ✅ A Cardano wallet (Nami, Eternl, etc.)

---

## 🔐 6. Environment Variables

An `env.example` file is provided.

### 📄 Setup:

```bash
cp env.example .env
```

Then fill in:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ussd_db
AFRICASTALKING_API_KEY=your_api_key
AFRICASTALKING_USERNAME=your_username
```

---

## ☎️ 7. Africa’s Talking Configuration

### Steps:

1. Create an account on **Africa’s Talking**
2. Generate an **API Key**
3. Create a USSD application

### 🔗 USSD Callback URL

⚠️ The USSD callback URL **must end with**:

```text
/ussd
```

Example:

```text
https://example.com/ussd
```

---

## 🚀 8. Running the Project

```bash
npm install
npm run dev
```

or

```bash
pnpm install
pnpm dev
```

---

## 🔐 9. Security & Architecture

* Off-chain and on-chain validation
* Non-reentrant smart contract
* Strict signature checks
* Clear separation: USSD / Blockchain / Database

---

## 🧩 10. Global Architecture

```text
[ Mobile Phone ]
      |
     USSD
      |
[ Node.js Backend ] ---- [ MySQL ]
      |
[ Cardano Blockchain ]
```

---

## 📌 Conclusion

This project demonstrates how **Cardano can be used for real-world African use cases**, even without smartphones, thanks to USSD.

👉 Secure smart contracts with maximum accessibility.

---


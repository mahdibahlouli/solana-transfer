import { Transaction, PublicKey, Connection, LAMPORTS_PER_SOL, SystemProgram, sendAndConfirmTransaction, } from "@solana/web3.js";
import "dotenv/config";
import { getKeypairFromEnvironment , airdropIfRequired  } from "@solana-developers/helpers";

// the client is able to provide the public key as and argument 
const receiver = process.argv[2] || null;

// checking if the client provided the public key  
if (!receiver) {
    console.log("no valid public key provided ! enter a valid public key :");
    process.exit(1)
}

console.log("loading the keypair from the file 🔄");
// keep in mind this is different than the argument because its not a string 
const senderKeypair = getKeypairFromEnvironment("SECRET_KEY2");
let sender = senderKeypair.publicKey;
console.log(`the public key was succesfully loaded : ${sender.toBase58()}`);


//finally i ended up creating a pubkey constrainer using the pubkey string 
const toPubkey = new PublicKey(receiver);

// creating a constractor for a transaction by using the function from the web3 js library 
const transaction = new Transaction();
const solArg = Number(process.argv[3]);
const solToSend = Math.round(solArg * LAMPORTS_PER_SOL); // safe rounding

const connection = new Connection(
  "https://api.devnet.solana.com",
  "confirmed",
);

// ✅ Airdrop if balance < minBalanceRequired
await airdropIfRequired(
  connection,
  sender,
  1 * LAMPORTS_PER_SOL,   // desired balance
  0.5 * LAMPORTS_PER_SOL  // minimum balance before airdrop
);

//creating the instruction 
const instruction = SystemProgram.transfer(
  {
    fromPubkey: sender,
    toPubkey,
    lamports: solToSend,
  }
);

//adding the instruction to the transaction  
transaction.add(instruction);

//sending the transaction by creating a signature that takes a cluster , transaction, an array of keypairs 

const signature = sendAndConfirmTransaction(connection, transaction,[senderKeypair]);
console.log(`sending ${solArg}SOL was succesfull`)

import express from "express";
import {HDNodeWallet} from "ethers";
import {mnemonicToSeedSync} from "bip39";
import {MNEMONIC} from "./config.js";
import cors from "cors";
import {Client} from "pg";

const client = new Client({
    user: "postgres",
    password: "shikharshukla123",
    host: "localhost",
    port: 5432,
    database: "eth_indexer",
});

client.connect();

const app = express();

const seed = mnemonicToSeedSync(MNEMONIC);

app.use(express.json());

app.use(cors());


app.post("/signup", async (req, res) => {
    
    const username = req.body.username;
    const password = req.body.password;


    const result = await client.query("INSERT INTO binanceUser (username, password, depositAddress, privateKey, balance) VALUES ($1, $2, $3, $4, $5) RETURNING id", [username, password, "", "", 0]);
    
    console.log(result);
    const userId = result.rows[0].id;

    const hdNode = HDNodeWallet.fromSeed(seed);
    const derivePath = `m/44'/60'/0'/0/${userId}`;
    const child = hdNode.derivePath(derivePath);

    console.log(`User ${userId} → ${child.address}`);

    await client.query("UPDATE binanceUser SET depositAddress=$1, privateKey=$2 WHERE id=$3", [child.address, child.privateKey, userId]);

    res.json({
        userId,
    })
})

app.post("/depositAddress/:userId", (req, res) => {})

app.listen(3000,() =>{
    console.log("Server is running on port 3000");
})

// PRIVATE KEY: 0xe648a4078dcc9791aa1ae83c2f73ab01eb8e88a95040f951f85c3ec224f9d7b2
// PUBLIC KEY: 0x02f9e0c3a1fad711f43bec1d0f6240f76c1cf3deef183fe49d69a519b22daa75ee
// ADDRESS: 0x330d186E0b579640DACFf2597EEad43fd6C67df3


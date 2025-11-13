// server.ts
import dotenv from "dotenv";
dotenv.config();
import { MongoClient, ServerApiVersion } from "mongodb";
import app from "./app"

const port= 5000;

let server;

const uri = `mongodb+srv://${process.env.db}:${process.env.pass}@cluster0.tqysnnt.mongodb.net/?appName=Cluster0`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const main = async () => {

    await client.connect();

    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    server= app.listen(port, () => {

    console.log(`Express is running on ${port}`)

    })

}

main();

export const db= client.db("express-recap");
export const userCollection= db.collection("user-collection")
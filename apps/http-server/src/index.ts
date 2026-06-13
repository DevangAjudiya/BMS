import express from "express";
import { client } from "@repo/prisma/client";
import dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hi there")
})

app.post("/signup",async (req,res)=>{
    const username=req.body.username;
    const password = req.body.password
    console.log("DATABASE_URL =", process.env.DATABASE_URL);
   try {
    const user = await client.user.create({
        data: {
            username,
            password,
        },
    });

    res.json(user);
    } catch (err) {
    console.error(err);
    res.status(500).json(err);
    }
})


const server = app.listen(8082, () => {
    console.log("you are on server 8082");
});
server.on("error", (err) => {
    console.error("Server error:", err);
});
process.on("uncaughtException", (err) => {
    console.error("uncaughtException:", err);
});
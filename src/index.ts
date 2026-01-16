import { PORT } from "./config/index.js";
import express from "express";

const app = express();


app.get("/", (req, res) => {
    res.json({ message: "server up and running" })
})

app.listen(PORT, () => {
    console.log("server running on port:" + PORT);
})
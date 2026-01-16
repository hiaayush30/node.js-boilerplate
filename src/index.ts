import express from "express";
import { logger, serverConfig } from "./config/index.js";
import apiRoutes from "./routes/index.js";

const app = express();

app.use("/api", apiRoutes);

app.listen(serverConfig.PORT, () => {
    console.log("server running on port:" + serverConfig.PORT);
    logger.info("Successfully started the server");
})
import express from "express";
import userRouter from "./routers/userRouter";
import agentRouter from "./routers/agent";

const app = express();

app.use("/user", userRouter);
app.use("/agent", agentRouter);

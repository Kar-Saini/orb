import { Router } from "express";

const userRouter = Router();

userRouter.post("/sign-in", () => {});
userRouter.post("/sign-up", () => {});
userRouter.get("/chats", () => {});

export default userRouter;

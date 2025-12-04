import { Router } from "express";

const agentRouter = Router();

agentRouter.post("/ask", async (req, res) => {
  const prompt = await req.body.prompt;
  res.json({ message: "Hello" });
});

export default agentRouter;

// app.ts
import express, { Application, Request, Response } from "express";
import userRouter from "../router/user.router"
import { notFound } from "../middleware/notFound";
import { globalErrorHandler } from "../middleware/globalErrorHandler";

const app: Application = express();
app.use(express.json())
app.use("/users", userRouter)


app.get("/", (req: Request,res: Response) => {
    res.send("Express is running")
})

app.use(notFound);
app.use(globalErrorHandler)

export default app;

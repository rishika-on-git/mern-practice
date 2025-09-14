import express from "express";

const userRouter = express.Router();
//routers


userRouter.post("/register", (req: express.Request, res: express.Response) => {
    //request processing logic should be in controller
    res.json({ message: "User Registered Successfully" });
});

export default userRouter;
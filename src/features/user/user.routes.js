import express from "express";
import UserCOntroller from "./user.controller.js";

const userRouter = express.Router();

const userController = new UserCOntroller();

userRouter.post("/signup", userController.signUp);
userRouter.post("/signin", userController.signIn);

export default userRouter;

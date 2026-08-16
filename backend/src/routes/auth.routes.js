import { Router } from "express";
import { register } from "../controller/auth.controller.js";
import { login ,googleAuthCallback} from "../controller/auth.controller.js";
import { validationRegisterUser } from "../validator/validator.js";
import { validationLoginUser } from "../validator/validator.js";
import passport from "passport";

const routes = Router();

routes.post("/register", validationRegisterUser,register);
routes.post("/login",validationLoginUser,login);

routes.get("/google", 
       passport.authenticate("google",
     { scope: ["profile", "email"] }));

routes.get("/google/callback", 
       passport.authenticate("google",{session:false,failedRedirect: "http://localhost:5173/login"}),
        googleAuthCallback,
)

routes.get('/me', authenticationUser, getMe);

export default routes;
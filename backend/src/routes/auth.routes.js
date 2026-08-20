import { Router } from "express";
import { register } from "../controller/auth.controller.js";
import { login ,googleAuthCallback,logout} from "../controller/auth.controller.js";
import { validationRegisterUser } from "../validator/validator.js";
import { validationLoginUser } from "../validator/validator.js";
import passport from "passport";
import { authenticationUser } from "../middleware/auth.middleware.js";
import { getMe } from "../controller/auth.controller.js";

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
routes.post('/logout',authenticationUser, logout);

export default routes;

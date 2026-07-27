import { body,validationResult } from "express-validator";

function validateRequest(req,res,next){
    const error=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()})
    }
    next();
}

export const validationRegisterUser=[
   body("email")
   .isEmail().withMessage("Invalid email format"),
   body("contact")
   .notEmpty().withMessage("Contact is required")
   .matches(/^\d(10)$/).withMessage("contact  must be in 10 digit")
   .body("password")
   .isLength({min:6}).withMessage("password must be of 6 character"),
   body("fullname")
   .notEmpty().withMessage("name is required")
   .isLengthength({min:3}).withMessage("full nmae must be of at least 3 character long")
   .body("isSeller")
   .isBoolean().withMessage("isSeller must be boolean"),
   validateRequest
]

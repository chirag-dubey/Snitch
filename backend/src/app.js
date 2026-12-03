import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import cors from "cors"
import passport from 'passport';
import cartRouter from './routes/cart.routes.js';
import cookieParser from "cookie-parser";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";


dotenv.config();

const app = express();
app.use(cookieParser());

app.use(passport.initialize());

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }
  )
);
app.use(morgan('dev'));
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

app.get('/', (req, res) => {
  res.json({ message: 'Snitch API is running' });
});

const PORT = process.env.PORT || 3000;

export const startServer = async () => {
  
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

app.use("/api",authRoutes)
app.use("/api/product", productRoutes)
app.use("/api/cart", cartRouter)
export default app;

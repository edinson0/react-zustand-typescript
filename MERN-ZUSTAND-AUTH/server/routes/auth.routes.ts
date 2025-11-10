import { Router } from "express";
import { loginHandler, profileHandler } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

router.post("/login", loginHandler);

router.get("/profile", requireAuth, profileHandler);

router.post("/register", (req, res) => {
  // Handle registration logic here
  res.send("Register route");
});

export default router;
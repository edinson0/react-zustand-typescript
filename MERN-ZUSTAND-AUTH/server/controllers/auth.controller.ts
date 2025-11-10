import { profile } from "console";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";

export const loginHandler = (req: Request, res: Response) => {
  
  const token = jwt.sign({test: "test"}, "secretkey", { expiresIn: 60*60*24 }, (err, token) => {
    if (err) {
      return res.status(500).send("Error generating token");
    }   

    res.json({ token });
  });
};

export const profileHandler = (req: Request, res: Response) => {
  res.json(req.user); 
}

export const registerHandler = (req: Request, res: Response) => {
  res.send({ message: "Register route" });
};
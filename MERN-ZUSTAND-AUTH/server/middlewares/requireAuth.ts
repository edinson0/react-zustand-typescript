import {Request,Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({message: 'Unauthorized'});
    }

    const token = authHeader.split(' ')[1];

    if(!token){
        return res.status(401).json({message: 'Unauthorized'});
    }

    jwt.verify(token, 'secretkey', (err, user) => {
        
        if(err){
            return res.status(401).json({message: 'Unauthorized'});
        }

        req.user = user;

        (req as any).user = user;
        next();
    });

};

import config from "../config/index.js";
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';

const auth = (...roles: string[]) =>{
    return (req:Request, res:Response, next:NextFunction) => {
       try{

         const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({message: 'Unauthorized'});
        }
        console.log(token);

        const decoded = jwt.verify(token, config.jwt_secret as string) as JwtPayload;
            req.user = decoded;


            if(roles.length && !roles.includes(req.user.role)){
                return res.status(403).json({message: 'Forbidden'});
            }



        next();

       }catch(err){
        return res.status(401).json({message: 'Unauthorized'});

       }

    }

    
}

export default auth;
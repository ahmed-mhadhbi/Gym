import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AuthUser } from "../types/express";

export const signToken = (payload: AuthUser) => {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"]
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.jwtSecret) as AuthUser;
};

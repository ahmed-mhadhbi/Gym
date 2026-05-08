import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const generateCheckInToken = (memberId: string) => {
  return jwt.sign({ memberId, type: "checkin" }, env.jwtSecret, { expiresIn: "15m" });
};

export const verifyCheckInToken = (token: string) => {
  return jwt.verify(token, env.jwtSecret) as { memberId: string; type: string };
};

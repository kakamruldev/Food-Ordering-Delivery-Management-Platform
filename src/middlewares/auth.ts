import { Role } from "../types.ts";
import { Request, Response, NextFunction } from "express";
import sendResponse from "../utils/sendResponse";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/config.js";
import { pool } from "../database/db.js";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;
      if (!token) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Unauthorized access!",
        });
      }

      const decode = jwt.verify(token, config.jwt_secret_token) as JwtPayload;
      // console.log("===", decode, "+++");
      const result = await pool.query(
        `
        SELECT * FROM users
        WHERE email = $1
        `,
        [decode.email],
      );
      if (result.rowCount === 0) {
        return sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "user not found!",
        });
      }
      // console.log(result.rows[0]);
      if(roles.length > 0 && !roles.includes(result.rows[0].role)) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Unauthorized access!",
        });
      }

      const authenticationUser = result.rows[0];
      delete authenticationUser.password;
      console.log("Authenticated User:", authenticationUser);
      req.user = authenticationUser;
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;

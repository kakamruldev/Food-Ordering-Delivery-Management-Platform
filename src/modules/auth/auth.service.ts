import config from "../../config/config";
import { pool } from "../../database/db";
import AppError from "../../utils/AppError";
import { IAuth } from "./auth.interface";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const loginAuthIntoDB = async (payload: IAuth) => {
  const { email, password } = payload;
  if (typeof email !== "string" || typeof password !== "string") {
    throw new AppError("validation Error", 400);
  }

  const checkResult = await pool.query(
    `
        SELECT * FROM users
        WHERE email=$1
        `,
    [email],
  );
  console.log(checkResult.rows[0]);

  const result = checkResult.rows[0];

  if (!result.email) {
    throw new AppError("Email Invalid!", 401);
  }
  const isPasswordMatch = await bcrypt.compare(password, result.password);
  if (!isPasswordMatch) {
    throw new AppError("Password Invalid!", 401);
  }
  const jwtPayload = {
    id: result.id,
    name: result.name,
    email: result.email,
    role: result.role,
  };
  const token = jwt.sign(jwtPayload, config.jwt_secret_token, {
    expiresIn: "1d",
  });

  console.log(jwtPayload);
  return { accessToken: token, User: jwtPayload };
};
export const authService = { loginAuthIntoDB };

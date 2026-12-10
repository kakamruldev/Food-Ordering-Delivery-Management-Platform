import { pool } from "../../database/db";
import { IUser } from "./users.interface";
import bcrypt from "bcrypt";

const createUserIntoDB = async (payload: IUser) => {
  const { name, email, password,role,is_active,phone } = payload;
  const hash = await bcrypt.hash(password, 10);
  if (!name || !email || !password) {
    throw new Error("Name, email and password are required!");
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email format!");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters!");
  }
  const existing_User = await pool.query(
    `
    SELECT * FROM users WHERE email = $1
    `,
    [email],
  );
  if (existing_User.rows.length > 0) {
    throw new Error("email already registered!");
  }

  const result = await pool.query(
    `
        INSERT INTO users(name,email,password,role,is_active,phone)
        VALUES($1,$2,$3,COALESCE($4,'customer'),COALESEC($5,true),$6)
        RETURNING *
        `,
    [name, email, hash,role,is_active,phone],
  );
  console.log(result.rows[0]);
  return result.rows[0];
};
const GetUserProfileIntoDB = async () => {
  const existingUser = await pool.query(
    `
        SELECT * FROM users
        `,
  );
  return existingUser.rows;
};
export const userService = { createUserIntoDB, GetUserProfileIntoDB };

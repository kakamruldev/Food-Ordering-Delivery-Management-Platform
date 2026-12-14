import { pool } from "../../database/db";
import { CreateRestaurantPayload } from "./restaurant.interface";

const createRestaurantIntoDB = async (
  payload: CreateRestaurantPayload,
  ownerId: string,
) => {
  const { name, description, image_url, phone, email, address, city } = payload;

  const result = await pool.query(
    `
    INSERT INTO restaurants(owner_id,
        name,
        description,
        image_url,
        phone,
        email,
        address,
        city)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
    `,
    [
      ownerId,
      name,
      description ?? null,
      image_url ?? null,
      phone ?? null,
      email,
      address,
      city ?? null,
    ],
  );
  return result.rows[0];
};
const getRestaurantIntoDB = async () => {
  const result = await pool.query(`
    SELECT * FROM restaurants
    `);
  return result.rows;
};
const getRestaurantByIdIntoDB = async (payload: any) => {
  const { id } = payload;
  const result = await pool.query(
    `
    SELECT * FROM restaurants
    WHERE id=$1
    `,
    [id],
  );
  return result.rows[0];
};
const updateRestaurantIntoDB = async (id: string) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT * FROM restaurants
       WHERE id = $1
       FOR UPDATE`,
      [id]
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
const deleteRestaurantIntoDB = async (payload: any) => {
  const { id } = payload;
  const result = await pool.query(
    `
    DELETE FROM restaurants
    WHERE id = $1
    RETURNING *
    `,
    [id],
  );
  console.log(result);
  return result.rows[0];
};

export const restaurantService = {
  createRestaurantIntoDB,
  getRestaurantIntoDB,
  getRestaurantByIdIntoDB,
  deleteRestaurantIntoDB,
  updateRestaurantIntoDB
};

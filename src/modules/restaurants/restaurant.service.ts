import { pool } from './../../database/db';
import { Result } from 'pg';
import { CreateRestaurantPayload, RestaurantUpdatePayload } from "./restaurant.interface";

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
const updateRestaurantIntoDB = async (
  id: string,
  payload: RestaurantUpdatePayload
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Check whether restaurant exists
    const existingRestaurant = await client.query(
      `SELECT id FROM restaurants WHERE id = $1`,
      [id]
    );

    if (existingRestaurant.rows.length === 0) {
      throw new Error("Restaurant not found!");
    }

    // Update restaurant
    const result = await client.query(
      `UPDATE restaurants
       SET
         name = COALESCE($1, name),
         description = COALESCE($2, description),
         image_url = COALESCE($3, image_url),
         phone = COALESCE($4, phone),
         email = COALESCE($5, email),
         address = COALESCE($6, address),
         city = COALESCE($7, city),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [
        payload.name ?? null,
        payload.description ?? null,
        payload.image_url ?? null,
        payload.phone ?? null,
        payload.email ?? null,
        payload.address ?? null,
        payload.city ?? null,
        id,
      ]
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
const restaurantStatusIntoDB = async (payload: any, id: string) => {
  const { is_open } = payload
  if (typeof is_open !== "boolean") {
    throw new Error("is_open must be a boolean value!");
  }

  const result = await pool.query(`
    UPDATE  restaurants
    SET is_open = COALESCE($1,is_open)
    WHERE id = $2
    RETURNING *
    `, [is_open, id])
  if (result.rows.length === 0) {
    throw new Error("Restaurant not found!");

  }
  return result.rows[0]

}
const restaurantAdminApprovedIntoDB = async (payload: any, id: string) => {
  const { is_approved } = payload
  const result = await pool.query(`
    UPDATE restaurants
    SET is_approved = COALESCE($1,is_approved)
    WHERE id = $2
    RETURNING *
    `, [is_approved, id])
  if (result.rowCount === 0) {
    throw new Error("No resuturant Found!")
  }
  return result.rows[0]
}
const restaurantAdminRejectIntoDB = async (payload: any, id: string) => {
  const { rejection_reason } = payload
  const result = await pool.query(`
    UPDATE restaurants
    SET
      is_approved = FALSE,
      rejection_reason = $1,
      updated_at = NOW()
    WHERE id = $2
    RETURNING *
    `, [rejection_reason, id])
  if (result.rowCount === 0) {
    throw new Error("No resutaurants Found!")
  }
  return result.rows[0]
}

export const  restaurantService = {
  createRestaurantIntoDB,
  getRestaurantIntoDB,
  getRestaurantByIdIntoDB,
  deleteRestaurantIntoDB,
  updateRestaurantIntoDB,
  restaurantStatusIntoDB,
  restaurantAdminApprovedIntoDB,
  restaurantAdminRejectIntoDB
};

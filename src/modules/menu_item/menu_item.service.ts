import { pool } from "../../database/db";
import { IMenuItem } from "./menu_item.interface";

const createMenuItemIntoDB = async (
  payload: IMenuItem,
  restaurantId: string,
) => {
  const {
    category_id,
    name,
    description,
    price,
    image_url,
    is_available,
    preparation_time,
  } = payload;

  const result = await pool.query(
    `INSERT INTO menu_items (restaurant_id, category_id, name, description,price, image_url, is_available, preparation_time)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
        `,
    [
      restaurantId,
      category_id,
      name,
      description,
      price,
      image_url,
      is_available,
      preparation_time,
    ],
  );
  console.log(result.rows[0]);
  return result.rows[0];
};
const getMenuItemsByRestaurantIdFromDB = async (restaurantId: string) => {
  const result = await pool.query(
    `
        SELECT * FROM menu_items
        WHERE restaurant_id=$1
        `,
    [restaurantId],
  );
  console.log(result.rows);
  return result.rows;
};

const getMenuItemByIdFromDB = async (id: string) => {
  const result = await pool.query(
    `
        SELECT * FROM menu_items
        WHERE id=$1
        `,
    [id],
  );
  return result.rows[0];
};

const updateMenuItemIntoDB = async (
  payload: IMenuItem, id:string
) => {
  const {
    name,
    description,
    price,
    image_url,
    is_available,
    preparation_time,
  } = payload;

  const result = await pool.query(
    `
        UPDATE menu_items
        SET 
            name = COALESCE($1, name),
            description = COALESCE($2, description),
            price = COALESCE($3, price),
            image_url = COALESCE($4, image_url),
            is_available = COALESCE($5, is_available),
            preparation_time = COALESCE($6, preparation_time),
            updated_at = NOW()
        WHERE id=$7
        RETURNING *
        `,
    [name, description, price, image_url, is_available, preparation_time , id],
  );
  console.log(result.rows)
  return result.rows;
};

const deleteMenuItemFromDB = async (id: string) => {
  const result = await pool.query(
    `
        DELETE FROM menu_items
        WHERE id=$1
        `,
    [id],
  );
  return result.rows;
};

export const itemService = {
  createMenuItemIntoDB,
  getMenuItemsByRestaurantIdFromDB,
  getMenuItemByIdFromDB,
  updateMenuItemIntoDB,
  deleteMenuItemFromDB,
};

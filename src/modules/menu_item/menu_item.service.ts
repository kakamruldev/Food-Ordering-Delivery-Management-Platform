import { pool } from "../../database/db";
import { IMenuItem } from "./menu_item.interface";

const createMenuItemIntoDB = async (payload: IMenuItem) => {
    const { categoryName, name, description,imageUrl, price, isAvailable, preparationTime, restaurantId } = payload;
    const categoryResult = await pool.query(
        `SELECT id FROM menu_categories WHERE name=$1 AND restaurant_id=$2`,
        [categoryName, restaurantId]
    );
    if(categoryResult.rowCount === 0) {
        throw new Error("Category not found for the given restaurant.");
    }
    const categoryId = categoryResult.rows[0].id;
    console.log("categoryId:", categoryId);
    const result = await pool.query(
        `INSERT INTO menu_items (category_id, name, description, image_url, price, is_available, preparation_time, restaurant_id, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
        RETURNING *
        `,
        [categoryId, name, description, imageUrl, price, isAvailable, preparationTime, restaurantId]
    );
    return result.rows[0];
};
const getMenuItemsByRestaurantIdFromDB = async (restaurantId: string) => {
    const result = await pool.query(
        `
        SELECT * FROM menu_items
        WHERE restaurant_id=$1
        `,
        [restaurantId]
    );
    return result.rows;
};

const getMenuItemByIdFromDB = async (id: string) => {
    const result = await pool.query(
        `
        SELECT * FROM menu_items
        WHERE id=$1
        `,
        [id]
    );
    return result.rows[0];
};

const updateMenuItemIntoDB = async (ownerId: string, itemId: string, payload: IMenuItem) => {
    const { categoryName, name, description,imageUrl, price, isAvailable, preparationTime } = payload;
    const restaurantResult = await pool.query(
        `
        SELECT id FROM restaurants
        WHERE owner_id=$1
        `,
        [ownerId]
    );
    if(restaurantResult.rowCount === 0) {
        throw new Error("Restaurant not found for the given owner.");
    }
    const restaurantId = restaurantResult.rows[0].id;

    const categoryResult = await pool.query(
        `SELECT id FROM menu_items WHERE name=$1 AND restaurant_id=$2`,
        [categoryName, restaurantId]
    );
    if(categoryResult.rowCount === 0) {
        throw new Error("Category not found for the given restaurant.");
    }
    let categoryId = categoryResult.rows[0].id;
    const result = await pool.query(
        `
        UPDATE menu_items
        SET 
            categoryId = COALESCE($1, categoryId),
            name = COALESCE($2, name),
            description = COALESCE($3, description),
            imageUrl = COALESCE($4, imageUrl),
            price = COALESCE($5, price),
            isAvailable = COALESCE($6, isAvailable),
            preparationTime = COALESCE($7, preparationTime),
            updated_at = NOW()
        WHERE id=$8
        `,
        [categoryId, name, description, imageUrl, price, isAvailable, preparationTime, itemId]
    );
    return result.rows;
};

const deleteMenuItemFromDB = async (id: string) => {
    const result = await pool.query(
        `
        DELETE FROM menu_items
        WHERE id=$1
        `,
        [id]
    );
    return result.rows;
};


export const categoryService = {
    createMenuItemIntoDB,
    getMenuItemsByRestaurantIdFromDB,
    getMenuItemByIdFromDB,
    updateMenuItemIntoDB,
    deleteMenuItemFromDB
}
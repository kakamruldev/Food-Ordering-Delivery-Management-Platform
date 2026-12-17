import { pool } from "./../../database/db";
import { ICategory } from "./menu_category.interface";

const createCategoryIntoDB = async (payload: ICategory) => {
    const { name, description, restaurantId } = payload;
    const result = await pool.query(
        `
        INSERT INTO menu_categories (name, description, restaurant_id, created_at, updated_at)
        VALUES ($1, $2, $3, NOW(), NOW())
        RETURNING *
        `,
        [name, description, restaurantId]
    );
    return result.rows[0];
};
const getCategoriesByRestaurantIdFromDB = async (restaurantId: string) => {
    const result = await pool.query(
        `
        SELECT * FROM menu_categories
        WHERE restaurant_id=$1
        `,
        [restaurantId]
    );
    return result.rows;
};

const getCategoryByIdFromDB = async (id: string) => {
    const result = await pool.query(
        `
        SELECT * FROM menu_categories
        WHERE id=$1
        `,
        [id]
    );
    return result.rows;
};

const updateCategoryIntoDB = async (id: string, payload: ICategory) => {
    const { name, description } = payload;
    const result = await pool.query(
        `
        UPDATE menu_categories
        SET 
            name = COALESCE($1, name),
            description = COALESCE($2, description),
            updated_at = NOW()
        WHERE id=$3
        RETURNING *
        `,
        [name, description, id]
    );
    return result.rows;
};

const deleteCategoryFromDB = async (id: string) => {
    const result = await pool.query(
        `
        DELETE FROM menu_categories
        WHERE id=$1
        `,
        [id]
    );
    return result.rows;
};


export const categoryService = {
    createCategoryIntoDB,
    getCategoriesByRestaurantIdFromDB,
    getCategoryByIdFromDB,
    updateCategoryIntoDB,
    deleteCategoryFromDB
}
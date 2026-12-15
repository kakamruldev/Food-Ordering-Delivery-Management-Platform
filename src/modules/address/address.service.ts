import { pool } from "../../database/db"
import { AddressPayload } from "./address.interface"

const createAddressIntoDB = async (payload: AddressPayload, userId: string) => {
    const { label, recipient_name, phone, address_line,
        city, postal_code, latitude,
        longitude, is_default } = payload
    const result = await pool.query(`
        INSERT INTO addresses (
        user_id,
        label,
        recipient_name,
        phone,
        address_line,
        city,
        postal_code,
        latitude,
        longitude,
        is_default
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *
        `, [userId,
        label,
        recipient_name,
        phone,
        address_line,
        city,
        postal_code ?? null,
        latitude ?? null,
        longitude ?? null,
        is_default,])
    console.log(result.rows[0])

    return result.rows[0];
}
const getAddressIntoDB = async () => {
    const result = await pool.query(`
        SELECT * FROM addresses
        `)
    return result.rows;
}
const getAddressByIdIntoDB = async (id: string) => {
    const result = await pool.query(
        `SELECT *
     FROM addresses
     WHERE id = $1 `,
        [id]
    );

    return result.rows[0] ?? null;
}
const updateAddressIntoDB = async (payload: any, id: string) => {
    const { address_line, phone } = payload
    const existingRestaurant = await pool.query(
        `SELECT id FROM addresses WHERE id = $1`,
        [id]
    );

    if (existingRestaurant.rows.length === 0) {
        throw new Error("addresses not found!");
    }

    const result = await pool.query(`
        UPDATE addresses
        SET address_line = COALESCE($1, address_line),
            phone = COALESCE($2, phone),
            updated_at = NOW()
        WHERE id = $3
        `, [address_line, phone, id])
    return result.rows[0];
}
const deleteAddressIntoDB = async (id: string) => {
    const result = await pool.query(
        `
    DELETE FROM addresses
    WHERE id = $1
    RETURNING *
    `,
        [id],
    );
    return result.rows[0];
}
const defaultAddressIntoDB = async (
    id: string,
    userId: string
) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock customer row to prevent concurrent default changes.
        await client.query(
            `SELECT id FROM users
       WHERE id = $1
       FOR UPDATE`,
            [userId]
        );

        // Check whether this address belongs to this customer.
        const address = await client.query(
            `SELECT id FROM addresses
       WHERE id = $1 AND user_id = $2`,
            [id, userId]
        );

        if (address.rows.length === 0) {
            await client.query("ROLLBACK");
            return null;
        }

        // Remove previous default address.
        await client.query(
            `UPDATE addresses
       SET is_default = FALSE,
           updated_at = NOW()
       WHERE user_id = $1 AND is_default = TRUE`,
            [userId]
        );

        // Set selected address as default.
        const result = await client.query(
            `UPDATE addresses
       SET is_default = TRUE,
           updated_at = NOW()
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
            [id, userId]
        );
        await client.query("COMMIT");
        return result.rows[0];
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}


export const addressService = {
    createAddressIntoDB,
    getAddressIntoDB,
    getAddressByIdIntoDB,
    updateAddressIntoDB,
    deleteAddressIntoDB,
    defaultAddressIntoDB

}
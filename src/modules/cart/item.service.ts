import { stringify } from "node:querystring";
import { pool } from "../../database/db";

const addItemToCartIntoDB = async (payload: any, customerId: String) => {
  const { menu_item_id, quantity } = payload;
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be a positive integer");
  }
  const menuItem = await pool.query(
    `
        SELECT * FROM menu_items
        WHERE id = $1
        `,
    [menu_item_id],
  );
  if (menuItem.rows.length === 0) {
    throw new Error("Menu Item Not Found");
  }

  if (!menuItem.rows[0].is_available) {
    throw new Error("Menu Item Is Not Available");
  }
  const restaurantId = menuItem.rows[0].restaurant_id;
  const cart = await pool.query(
    `
    SELECT * FROM carts
    WHERE customer_id = $1
    AND status = 'active'
    FOR UPDATE
    `,
    [customerId],
  );
  //   if (cart.rowCount === 0) {
  //     throw new Error("not avaliable");
  //   }
  const newCart = await pool.query(
    `
    INSERT INTO carts
    (customer_id,restaurant_id,status)
    VALUES ($1, $2, 'active')
     RETURNING *
    `,
    [customerId, restaurantId],
  );
  const cartItem = await pool.query(
    `INSERT INTO cart_items
       (cart_id, menu_item_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (cart_id, menu_item_id)
       DO UPDATE SET
       quantity = cart_items.quantity + EXCLUDED.quantity,
       updated_at = NOW()
       RETURNING *`,
    [newCart.rows[0].id, menu_item_id, quantity],
  );
  return cartItem.rows[0];
};
const getCartFromDB = async (customerId: string) => {
  const cartResult = await pool.query(
    `SELECT *
     FROM carts
     WHERE customer_id = $1 AND status = 'active'`,
    [customerId],
  );

  if (cartResult.rows.length === 0) {
    return null;
  }

  const cart = cartResult.rows[0];

  const restaurantResult = await pool.query(
    `SELECT *
     FROM restaurants
     WHERE id = $1`,
    [cart.restaurant_id],
  );
  const cartItemsResult = await pool.query(
    `SELECT
       cart_items.id AS cart_item_id,
       cart_items.cart_id,
       cart_items.menu_item_id,
       cart_items.quantity,
       cart_items.created_at,
       cart_items.updated_at,
       menu_items.name AS item_name,
       menu_items.description AS item_description,
       menu_items.image_url,
       menu_items.price,
       (menu_items.price * cart_items.quantity) AS item_total
     FROM cart_items
     INNER JOIN menu_items
       ON menu_items.id = cart_items.menu_item_id
     WHERE cart_items.cart_id = $1
     ORDER BY cart_items.created_at ASC`,
    [cart.id],
  );

  const subtotal = cartItemsResult.rows.reduce(
    (total, item) => total + Number(item.item_total),
    0,
  );

  return {
    cart_id: cart.id,
    status: cart.status,
    restaurant: restaurantResult.rows[0] || null,
    items: cartItemsResult.rows,
    subtotal: subtotal.toFixed(2),
  };
};
const updateCartItemIntoDB = async (
  customerId: string,
  cartItemId: string,
  quantity: number,
) => {
  const result = await pool.query(
    `UPDATE cart_items
     SET quantity = $1,
         updated_at = NOW()
     FROM carts
     WHERE cart_items.id = $2
       AND carts.id = cart_items.cart_id
       AND carts.customer_id = $3
       AND carts.status = 'active'
     RETURNING cart_items.*`,
    [quantity, cartItemId, customerId],
  );

  if (result.rows.length === 0) {
    throw new Error("Cart item not found");
  }

  await pool.query(
    `UPDATE carts
     SET updated_at = NOW()
     WHERE customer_id = $1 AND status = 'active'`,
    [customerId],
  );
  console.log(result.rows[0]);

  return result.rows[0];
};
const removeCartItemFromDB = async (customerId: string, cartItemId: string) => {
  const result = await pool.query(
    `DELETE FROM cart_items
     USING carts
     WHERE cart_items.id = $1
       AND carts.id = cart_items.cart_id
       AND carts.customer_id = $2
       AND carts.status = 'active'
     RETURNING cart_items.*`,
    [cartItemId, customerId],
  );

  if (result.rows.length === 0) {
    throw new Error("Cart item not found");
  }

  await pool.query(
    `UPDATE carts
     SET updated_at = NOW()
     WHERE customer_id = $1 AND status = 'active'`,
    [customerId],
  );

  return result.rows[0];
};
const clearCartFromDB = async (customerId: string) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const cartResult = await client.query(
      `SELECT id
       FROM carts
       WHERE customer_id = $1 AND status = 'active'
       FOR UPDATE`,
      [customerId],
    );

    if (cartResult.rows.length === 0) {
      throw new Error("No active cart found");
    }

    const cartId = cartResult.rows[0].id;

    const deleteResult = await client.query(
      `DELETE FROM cart_items
       WHERE cart_id = $1`,
      [cartId],
    );

    await client.query(
      `UPDATE carts
       SET updated_at = NOW()
       WHERE id = $1`,
      [cartId],
    );

    await client.query("COMMIT");

    return {
      deleted_items: deleteResult.rowCount,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const CartService = {
  addItemToCartIntoDB,
  getCartFromDB,
  updateCartItemIntoDB,
  removeCartItemFromDB,
  clearCartFromDB,
};

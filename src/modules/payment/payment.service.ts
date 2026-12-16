import { pool } from "../../database/db";

const createPaymentIntoDB = async (
  order_id: string,
  user_id: string,
  payment_method: string,
) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const orderResult = await client.query(
      `
      SELECT *
      FROM orders
      WHERE id = $1
      AND user_id = $2
      FOR UPDATE
            `,
      [order_id, user_id],
    );
    if (orderResult.rows.length === 0) {
      throw new Error("Order not found or unauthorized");
    }
    const order = orderResult.rows[0];
    if (order.payment_status === "successful") {
      throw new Error("Order has already been paid");
    }
    const pendingPayment = await client.query(
      `
      SELECT *
      FROM payments
      WHERE order_id = $1
      AND status = 'pending'
      FOR UPDATE
      `,
      [order_id],
    );
    if (pendingPayment.rows.length > 0) {
      throw new Error("A payment attempt is already pending");
    }
    const result = await client.query(
      `
      INSERT INTO payments (
        order_id,
        payment_method,
        amount,
        status
      )
      VALUES ($1, $2, $3, 'pending')
      RETURNING *
      `,
      [order_id, payment_method, order.total_amount],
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
const getPaymentDetailsIntoDB = () => {};
const getOrderHistoryPaymentIntoDB = () => {};
const webHookPaymentIntoDB = () => {};

export const paymentService = {
  createPaymentIntoDB,
  getPaymentDetailsIntoDB,
  getOrderHistoryPaymentIntoDB,
  webHookPaymentIntoDB,
};

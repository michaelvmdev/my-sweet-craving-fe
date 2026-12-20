import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import pool from "@/lib/db";
import Orders from "./Orders";
import type { Order, Product } from "./types";

export default async function OrdersPage() {
  if (!(await isAdmin())) redirect("/admin");

  const [orders, products] = await Promise.all([
    pool.query<Order>(`
      SELECT o.order_id AS id, o.customer, o.status, o.version,
             json_agg(json_build_object(
               'productId', i.product_id, 'quantity', i.quantity,
               'delivery', to_char(i.delivery_date, 'YYYY-MM-DD')
             ) ORDER BY i.position) AS items
      FROM orders o JOIN order_items i USING (order_id)
      GROUP BY o.order_id
      ORDER BY min(i.delivery_date), o.order_id DESC
    `),
    pool.query<Product>(`
      SELECT product_id AS id, product_name AS name, product_active AS active
      FROM products ORDER BY product_name
    `),
  ]);

  return <Orders orders={orders.rows} products={products.rows} />;
}

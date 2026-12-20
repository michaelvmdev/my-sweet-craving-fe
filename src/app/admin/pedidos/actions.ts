"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { UUID_RE } from "@/lib/admin-products";
import pool from "@/lib/db";
import { statuses, type Status } from "./types";

const expired = "Tu sesión terminó. Vuelve a iniciar sesión.";
const conflict = "El pedido cambió o fue eliminado. Recarga la página antes de continuar.";
const invalid = "Revisa el cliente, el estado y los datos de cada producto.";

function positiveInt(n: number) {
  return Number.isInteger(n) && n > 0 && n <= 2147483647;
}

function validDate(value: string) {
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function saveOrder(id: number | null, version: number, form: FormData) {
  if (!(await isAdmin())) return expired;
  if (id !== null && (!positiveInt(id) || !positiveInt(version))) return invalid;
  const customer = String(form.get("customer") ?? "").trim();
  const status = form.get("status") as Status;
  const ids = form.getAll("product").map(String);
  const quantities = form.getAll("quantity").map(Number);
  const dates = form.getAll("delivery").map(String);
  if (!customer || customer.length > 200 || !statuses.includes(status) ||
      !ids.length || ids.length !== quantities.length || ids.length !== dates.length ||
      !ids.every(value => UUID_RE.test(value)) || !quantities.every(positiveInt) ||
      !dates.every(validDate)) return invalid;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = id === null
      ? await client.query("INSERT INTO orders (customer, status) VALUES ($1, $2) RETURNING order_id", [customer, status])
      : await client.query(`
          UPDATE orders SET customer = $1, status = $2, version = version + 1
          WHERE order_id = $3 AND version = $4 RETURNING order_id
        `, [customer, status, id, version]);
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return conflict;
    }
    const orderId = result.rows[0].order_id;
    // Permite conservar productos desactivados en pedidos anteriores.
    const unavailable = await client.query(`
      SELECT 1 FROM unnest($1::uuid[]) AS requested(product_id)
      LEFT JOIN products p USING (product_id)
      WHERE p.product_active IS NOT TRUE AND NOT EXISTS (
        SELECT 1 FROM order_items i
        WHERE i.order_id = $2 AND i.product_id = requested.product_id
      )
    `, [ids, orderId]);
    if (unavailable.rowCount) {
      await client.query("ROLLBACK");
      return "Hay un producto que ya no está disponible. Revisa el detalle.";
    }
    await client.query("DELETE FROM order_items WHERE order_id = $1", [orderId]);
    await client.query(`
      INSERT INTO order_items (order_id, product_id, quantity, delivery_date, position)
      SELECT $1, product, quantity, delivery, ordinality
      FROM unnest($2::uuid[], $3::int[], $4::date[]) WITH ORDINALITY
        AS items(product, quantity, delivery, ordinality)
    `, [orderId, ids, quantities, dates]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  revalidatePath("/admin/pedidos");
  return null;
}

export async function deleteOrder(id: number, version: number) {
  if (!(await isAdmin())) return expired;
  if (!positiveInt(id) || !positiveInt(version)) return invalid;
  const result = await pool.query("DELETE FROM orders WHERE order_id = $1 AND version = $2", [id, version]);
  if (!result.rowCount) return conflict;
  revalidatePath("/admin/pedidos");
  return null;
}

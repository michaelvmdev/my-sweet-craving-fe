import pool from "@/lib/db";

export async function listCatalogCategories() {
  const { rows } = await pool.query(`
    SELECT c.category_slug AS id, c.category_name AS name,
           c.category_icon AS icon, c.sort_order
    FROM categories c
    WHERE c.category_active AND EXISTS (
      SELECT 1 FROM products p
      WHERE p.category_id = c.category_id AND p.product_active
    )
    ORDER BY c.sort_order
  `);
  return rows;
}

-- Ejecutar después de schema.sql, en el mismo esquema que products.
BEGIN;

CREATE TABLE orders (
  order_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer VARCHAR(200) NOT NULL CHECK (btrim(customer) <> ''),
  status TEXT NOT NULL DEFAULT 'Por confirmar'
    CHECK (status IN ('Por confirmar', 'Pendiente', 'Atendido')),
  version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders ON DELETE CASCADE,
  position INTEGER NOT NULL,
  product_id UUID NOT NULL REFERENCES products(product_id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  delivery_date DATE NOT NULL,
  PRIMARY KEY (order_id, position)
);

COMMIT;

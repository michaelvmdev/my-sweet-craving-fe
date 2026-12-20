"use client";

import { useState, useTransition, type FormEvent } from "react";
import { deleteOrder, saveOrder } from "./actions";
import { statuses, type Item, type Order, type Product, type Status } from "./types";

const primary = "rounded-full bg-[#8B1A4A] hover:bg-[#6B1235] text-white text-sm font-semibold px-5 py-3 disabled:opacity-50";
const input = "block w-full min-w-0 mt-1 rounded-xl border border-gray-300 bg-white px-3 py-2.5 font-normal focus:outline-rose-700";
const badge = {
  "Por confirmar": "bg-slate-100 text-slate-700",
  Pendiente: "bg-amber-100 text-amber-900",
  Atendido: "bg-emerald-100 text-emerald-800",
};
const filters = [...statuses, "Todos"] as const;

export default function Orders({ orders, products }: { orders: Order[]; products: Product[] }) {
  const [filter, setFilter] = useState<Status | "Todos">("Pendiente");
  const [editing, setEditing] = useState<Order | "new" | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, start] = useTransition();
  const visible = orders.filter(o => filter === "Todos" || o.status === filter);
  const names = new Map(products.map(p => [p.id, p.name]));

  function open(order: typeof editing) {
    setError("");
    setNotice("");
    setEditing(order);
    window.scrollTo(0, 0);
  }

  function submit(action: () => Promise<string | null>, success: string, nextFilter = filter) {
    setError("");
    setNotice("");
    start(async () => {
      try {
        const message = await action();
        if (message) setError(message);
        else {
          setEditing(null);
          setFilter(nextFilter);
          setNotice(success);
        }
      } catch {
        setError("No se pudo confirmar el cambio. Revisa tu conexión y recarga la lista.");
      }
      window.scrollTo(0, 0);
    });
  }

  return (
    <div className="max-w-5xl text-[#2d1b1b]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-serif text-3xl font-bold text-[#8B1A4A]">
          {!editing ? "Pedidos" : editing === "new" ? "Nuevo pedido" : "Modificar pedido #" + editing.id}
        </h1>
        {!editing && <button className={primary} disabled={busy} onClick={() => open("new")}>+ Nuevo pedido</button>}
      </div>
      {error && <p role="alert" className="mb-4 text-red-800">{error}</p>}
      {notice && <p role="status" className="mb-4 text-emerald-800">{notice}</p>}
      {editing ? (
        <OrderForm
          order={editing === "new" ? null : editing}
          products={products}
          busy={busy}
          cancel={() => open(null)}
          save={form => submit(
            () => saveOrder(editing === "new" ? null : editing.id, editing === "new" ? 0 : editing.version, form),
            editing === "new" ? "Pedido creado." : "Cambios guardados.",
            form.get("status") as Status
          )}
        />
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.map(status => (
              <button key={status} disabled={busy} aria-pressed={filter === status}
                onClick={() => { setFilter(status); setNotice(""); }}
                className="text-sm rounded-full px-4 py-2 bg-white border border-rose-200 aria-pressed:bg-[#6B1235] aria-pressed:text-white">
                {status} · {status === "Todos" ? orders.length : orders.filter(o => o.status === status).length}
              </button>
            ))}
          </div>
          {!visible.length && <p className="rounded-2xl bg-white border border-rose-100 text-center py-12 text-gray-500">
            {filter === "Todos" ? "Aún no hay pedidos." : "No hay pedidos en este estado."}
          </p>}
          <div className="space-y-4">
            {visible.map(order => (
              <article key={order.id} className="bg-white rounded-2xl border border-rose-100 shadow-sm p-5">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="font-semibold text-lg wrap-anywhere">#{order.id} · {order.customer}</h2>
                  <span className={"rounded-full px-3 py-1 text-xs font-medium " + badge[order.status]}>{order.status}</span>
                  <div className="flex gap-5 sm:ml-auto text-sm font-semibold">
                    <button disabled={busy} onClick={() => open(order)} className="text-[#8B1A4A] hover:underline">Modificar</button>
                    <button disabled={busy} className="text-red-700 hover:underline" onClick={() => {
                      if (window.confirm("¿Eliminar el pedido #" + order.id + " de " + order.customer + " y todo su detalle?")) {
                        submit(() => deleteOrder(order.id, order.version), "Pedido eliminado.");
                      }
                    }}>Eliminar</button>
                  </div>
                </div>
                <ul className="mt-3 text-sm">
                  {order.items.map((item, index) => (
                    <li key={index} className="flex flex-wrap justify-between gap-2 border-t border-rose-50 pt-2 mt-2">
                      <span>{item.quantity} × {names.get(item.productId)}</span>
                      <time dateTime={item.delivery} className="text-gray-600">Entrega {item.delivery.split("-").reverse().join("/")}</time>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function OrderForm({ order, products, busy, cancel, save }: {
  order: Order | null;
  products: Product[];
  busy: boolean;
  cancel: () => void;
  save: (form: FormData) => void;
}) {
  const [lines, setLines] = useState<{ key: number; item: Item | null }[]>(() =>
    order?.items.map((item, key) => ({ key, item })) ?? [{ key: 0, item: null }]
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!busy) save(new FormData(event.currentTarget));
  }

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-2xl shadow-sm border border-rose-100 p-4 sm:p-6">
      <fieldset disabled={busy} className="min-w-0 space-y-6 text-sm font-medium">
        <div className="grid sm:grid-cols-2 gap-4">
          <label>Cliente
            <input className={input} name="customer" required pattern=".*\S.*" maxLength={200} defaultValue={order?.customer} placeholder="Nombre del cliente" />
          </label>
          <label>Estado
            <select name="status" className={input} defaultValue={order?.status ?? "Por confirmar"}>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
        <h2 className="font-serif text-xl font-bold">Detalle del pedido</h2>
        {lines.map(({ key, item }, index) => (
          <div key={key} className="grid sm:grid-cols-2 lg:grid-cols-[1fr_6rem_11rem_auto] gap-3 items-end border-t border-rose-100 pt-4">
            <label className="min-w-0 sm:col-span-2 lg:col-span-1">Producto {index + 1}
              <select className={input} name="product" required defaultValue={item?.productId ?? ""}>
                <option value="" disabled>Selecciona un producto</option>
                {products.filter(p => p.active || p.id === item?.productId).map(p =>
                  <option key={p.id} value={p.id}>{p.name}{!p.active && " (inactivo)"}</option>
                )}
              </select>
            </label>
            <label>Cantidad
              <input className={input} name="quantity" type="number" min="1" max="2147483647" required defaultValue={item?.quantity ?? 1} />
            </label>
            <label className="min-w-0">Fecha de entrega
              <input className={input} name="delivery" type="date" required min="1000-01-01" max="9999-12-31" defaultValue={item?.delivery} />
            </label>
            <button type="button" disabled={lines.length === 1} className="text-red-700 disabled:opacity-40 py-3"
              aria-label={"Quitar producto " + (index + 1)} onClick={() => setLines(lines.filter(line => line.key !== key))}>Quitar</button>
          </div>
        ))}
        <button type="button" className="text-[#8B1A4A] font-semibold py-2" onClick={() =>
          setLines([...lines, { key: lines[lines.length - 1].key + 1, item: null }])
        }>+ Agregar producto</button>
        <div className="flex flex-wrap items-center justify-end gap-5 border-t border-rose-100 pt-5">
          <button type="button" onClick={cancel}>Cancelar</button>
          <button type="submit" className={primary}>{busy ? "Guardando…" : order ? "Guardar cambios" : "Crear pedido"}</button>
        </div>
      </fieldset>
    </form>
  );
}

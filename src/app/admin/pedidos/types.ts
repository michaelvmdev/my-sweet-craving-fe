export const statuses = ["Por confirmar", "Pendiente", "Atendido"] as const;
export type Status = typeof statuses[number];
export type Product = { id: string; name: string; active: boolean };
export type Item = { productId: string; quantity: number; delivery: string };
export type Order = {
  id: number;
  version: number;
  customer: string;
  status: Status;
  items: Item[];
};

import { NextResponse } from "next/server";
import { listCatalogCategories } from "@/lib/catalog-categories";

export async function GET() {
  return NextResponse.json(await listCatalogCategories());
}

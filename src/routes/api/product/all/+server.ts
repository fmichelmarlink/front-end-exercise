import data from "$lib/data/products.json";
import { json } from "@sveltejs/kit";

export async function GET() {
  return json(data);
}

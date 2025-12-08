import { json } from "@sveltejs/kit";
import data from "$lib/data/installations.json";

export async function GET() {
  return json(data);
}

import data from "$lib/data/devices.json";
import { json } from "@sveltejs/kit";

export async function GET() {
  return json(data);
}

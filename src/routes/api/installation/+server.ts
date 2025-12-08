import data from "$lib/data/compatibilities.json";
import { json } from "@sveltejs/kit";

export async function POST({ request }) {
  try {
    const requestData = await request.json();

    const { installation, device, product } = requestData;

    if (!installation || !device || !product) {
      return json(
        { error: "Missing required fields: installation, device, or product." },
        { status: 422 }
      );
    }

    const compatibleInstallation = data.find(
      (item) => item.imei === device && item.product === product
    );

    if (compatibleInstallation === undefined) {
      return json(
        { error: "Product and device are not compatible" },
        { status: 400 }
      );
    }

    return json(
      {
        message: "installation successfully created",
        installation: {
          installation,
          device: compatibleInstallation.imei,
          product: compatibleInstallation.product,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return json({ error: "Internal server error" }, { status: 500 });
  }
}

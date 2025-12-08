import data from "$lib/data/compatibilities.json";
import { json } from "@sveltejs/kit";

export async function GET({ url }) {
  try {
    const urlParams = url.searchParams;
    const device = urlParams.get("device");
    const product = urlParams.get("product");

    if (!device || !product) {
      return json(
        { error: "Missing required fields: device, or product." },
        { status: 422 }
      );
    }

    const compatibleInstallation = data.find(
      (item) => item.imei === device && item.product === product
    );

    if (compatibleInstallation === undefined) {
      return json(
        {
          message: "Product and device are not compatible",
          isCompatible: false,
        },
        { status: 200 }
      );
    }

    return json(
      {
        message: "Product and device are compatible",
        isCompatible: true,
      },
      { status: 200 }
    );
  } catch (error) {
    return json({ error: "An error occurred" }, { status: 500 });
  }
}

<script>
  import { createEventDispatcher } from "svelte";

  let selectedInstallation = "";
  let selectedDevice = "";
  let selectedProduct = "";

  const dispatchEvent = createEventDispatcher();

  $: selectedInstallation.length &&
  selectedDevice.length &&
  selectedProduct.length
    ? dispatchEvent("formCompleted", {
        installation: selectedInstallation,
        device: selectedDevice,
        product: selectedProduct,
      })
    : null;
</script>

<form class="flex">
  <div class="field installation p-4 bg-slate-100">
    <label for="installation">Installation</label>
    <select id="installation" bind:value={selectedInstallation}>
      <option value="" disabled selected> -- Select installation -- </option>
      <option value="DALO-SITE048-OW01">DALO-SITE048-OW01</option>
      <option value="BPNS-SITE004-OW01">BPNS-SITE004-OW01</option>
      <option value="HLX-SITE011-OW01">HLX-SITE011-OW01</option>
    </select>
  </div>
  <div class="field device p-4 bg-slate-100">
    <label for="device">Device</label>
    <select id="device" bind:value={selectedDevice}>
      <option value="" disabled selected> -- Select device -- </option>
      <option value="351235870003230">351235870003230</option>
      <option value="357630615000968">357630615000968</option>
    </select>
  </div>
  <div class="field product p-4 bg-slate-100">
    <label for="product">Product</label>
    <select id="product" bind:value={selectedProduct}>
      <option value="" disabled selected> -- Select product -- </option>
      <option value="SC-0000028502">SC-0000028502</option>
      <option value="SC-0000054789">SC-0000054789</option>
      <option value="SC-0000069166">SC-0000069166</option>
    </select>
  </div>
</form>

<style>
  .field {
    display: flex;
    gap: 0.5rem;
    flex-direction: column;
  }

  .field label {
    font-weight: 700;
  }
</style>

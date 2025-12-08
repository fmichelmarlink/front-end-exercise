<script>
  import { apiClient } from "../shared/axios";
  import ProvisioningForm from "../components/provisioning-form.svelte";
  import MessageBanner from "../components/ui/message-banner.svelte";
  import { installationStore } from "../shared/stores/installation";

  let errorMessage = "";

  /**
   * @param {{ device: string, product: string }} param0
   */
  function validateInstallationConfig({ device, product }) {
    // Placeholder for future implementation

    apiClient
      .get("/installation/validate-installation-config", {
        params: {
          device,
          product,
        },
      })
      .then(
        /**
         * @param {{ data: any }} response
         */
        (response) => {
          console.log("compatibility:", response.data);
        }
      )
      .catch(
        /**
         * @param {{ response: {data: {error: string}} }} error
         */
        (error) => {
          errorMessage =
            error.response?.data?.error ||
            "An unexpected error occurred during provisioning.";
        }
      );
  }

  /**
   * @param {{ installation: string, device: string, product: string }} param0
   */
  function createInstallation({ installation, device, product }) {
    // Placeholder for future implementation

    apiClient
      .post("/installation", {
        installation,
        device,
        product,
      })
      .then(
        /**
         * @param {{ data: any }} response
         */
        (response) => {
          console.log("Provisioning successful:", response.data);
        }
      )
      .catch(
        /**
         * @param {{ response: {data: {error: string}} }} error
         */
        (error) => {
          errorMessage =
            error.response?.data?.error ||
            "An unexpected error occurred during provisioning.";
        }
      );
  }

  /**
   * @param {{ detail: { installation: string, device: string, product: string } }} event
   */
  function handleProvision(event) {
    const { installation, device, product } = event.detail;

    installationStore.set({ name: installation, device, product });
  }

  $: if ($installationStore) {
    createInstallation({
      installation: $installationStore.name,
      device: $installationStore.device,
      product: $installationStore.product,
    });
  }
</script>

<p>
  Bienvenue sur Wan web, votre portail vers une expérience en ligne unique en
  Europe. Explorez nos services et découvrez comment nous connectons les gens à
  travers le continent.
</p>
<div class="provisioning-result">
  {#if $installationStore}
    Installation créée avec succès :
    <ul>
      <li>Installation: {$installationStore.name}</li>
      <li>Device: {$installationStore.device}</li>
      <li>Product: {$installationStore.product}</li>
    </ul>
  {/if}
</div>
<div class="provisioning-section">
  <ProvisioningForm on:formCompleted={handleProvision} />
  <MessageBanner>
    Créez votre première connexion wan web grâce au provisioning form ci-dessous
  </MessageBanner>
</div>
<div>
  <button class="border border-blue-700 py-2 px-4">Create</button>
  {#if errorMessage}
    <MessageBanner type="error">{errorMessage}</MessageBanner>
  {/if}
</div>

<style>
  .provisioning-section {
    display: flex;
    margin-top: 1.5rem;
  }
</style>

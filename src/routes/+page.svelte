<script>
  import { apiClient } from "../shared/axios";
  import ProvisioningForm from "../components/provisioning-form.svelte";
  import MessageBanner from "../components/ui/message-banner.svelte";
  import { installationStore } from "../shared/stores/installation";

  let errorMessage = "";
  let isInstallationConfigValid = false;
  /**
   * @type {{ name: string, device: string, product: string } | null}
   */
  let createdInstallation = null;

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
         * @param {{ data: {message: string, isCompatible: boolean} }} response
         */
        (response) => {
          if (response.data.isCompatible) {
            errorMessage = "";
            isInstallationConfigValid = true;
          } else {
            errorMessage =
              response.data.message ||
              "The selected device and product are not compatible.";
            isInstallationConfigValid = false;
          }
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
          createdInstallation = response.data.installation;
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
    validateInstallationConfig({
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
<div class="provisioning-section">
  <ProvisioningForm on:formCompleted={handleProvision} />
  <MessageBanner>
    Créez votre première connexion wan web grâce au provisioning form ci-dessous
  </MessageBanner>
</div>
<div class="mt-4">
  {#if $installationStore && isInstallationConfigValid}
    <button
      class="border border-blue-700 py-2 px-4"
      on:click={() =>
        createInstallation({
          installation: $installationStore.name,
          device: $installationStore.device,
          product: $installationStore.product,
        })}>Create</button
    >
  {/if}
</div>
{#if errorMessage}
  <MessageBanner type="error">{errorMessage}</MessageBanner>
{/if}
{#if $installationStore && isInstallationConfigValid && createdInstallation}
  <div class="provisioning-result mt-4 border border-slate-700 p-4">
    <span class="font-bold">Installation créée avec succès :</span>
    <ul>
      <li>Installation: {createdInstallation.name}</li>
      <li>Device: {createdInstallation.device}</li>
      <li>Product: {createdInstallation.product}</li>
    </ul>
  </div>
{/if}

<style>
  .provisioning-section {
    display: flex;
    margin-top: 1.5rem;
    flex-direction: column-reverse;
  }
</style>

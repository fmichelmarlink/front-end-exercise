import { writable } from "svelte/store";

/**
 * @type {import('svelte/store').Writable<{
 *  name: string,
 *  device: string,
 *  product: string,
 * } | null>}
 */
export const installationStore = writable(null);

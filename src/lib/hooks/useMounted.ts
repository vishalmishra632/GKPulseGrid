import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True once mounted on the client (false during SSR and the first client
 *  render), without a hydration mismatch or a setState-in-effect. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

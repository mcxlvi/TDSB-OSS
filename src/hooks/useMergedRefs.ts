import { useMemo, type Ref, type RefCallback } from "react";

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return (value) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === "function") {
        const cleanup = ref(value);
        return typeof cleanup === "function" ? cleanup : () => ref(null);
      }
      if (ref) {
        ref.current = value;
        return () => (ref.current = null);
      }
    });

    return () => cleanups.forEach((cleanup) => cleanup?.());
  };
}

export function useMergedRefs<T>(firstRef: Ref<T> | undefined, secondRef?: Ref<T> | undefined) {
  return useMemo(() => mergeRefs(firstRef, secondRef), [firstRef, secondRef]);
}

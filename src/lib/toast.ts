"use client";

import { toast as baseToast } from "@ui-sdk/react/toast";

export const TOAST_MOUNT_EVENT = "cardfilter:toast-mount";

function wakeToaster() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(TOAST_MOUNT_EVENT));
  }
}

export const toast = new Proxy(baseToast, {
  apply(target, thisArg, argArray) {
    wakeToaster();
    return Reflect.apply(target, thisArg, argArray);
  },
  get(target, prop, receiver) {
    const value = Reflect.get(target, prop, receiver);
    if (typeof value !== "function") return value;
    return (...args: unknown[]) => {
      if (prop !== "dismiss") wakeToaster();
      return (value as (...a: unknown[]) => unknown).apply(target, args);
    };
  },
});

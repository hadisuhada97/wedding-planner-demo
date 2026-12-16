import { useEffect, useState } from "react";
import { getCachedImage, getImage } from "@/lib/imageStore";
import { KONSEP_DEFS } from "@/data/constants";

export const UMUM = { key: "umum", title: "Inspirasi umum", icon: "image" };
export const MOOD_CATS = [UMUM, ...KONSEP_DEFS];
export const catTitle = (key) => MOOD_CATS.find((c) => c.key === key)?.title || UMUM.title;

// Resolve a pin's image: stock URL (sample) or compressed upload in IndexedDB.
export const usePinSrc = (pin) => {
  const [src, setSrc] = useState(() => pin?.src || (pin?.imgId && getCachedImage(pin.imgId)) || null);
  useEffect(() => {
    let alive = true;
    if (!pin) return undefined;
    if (pin.src) setSrc(pin.src);
    else if (pin.imgId) getImage(pin.imgId).then((v) => alive && setSrc(v || null)).catch(() => alive && setSrc(null));
    return () => { alive = false; };
  }, [pin?.src, pin?.imgId]); // eslint-disable-line react-hooks/exhaustive-deps
  return src;
};

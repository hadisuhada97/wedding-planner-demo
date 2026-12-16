import { Heart, ImageOff } from "lucide-react";
import { usePinSrc } from "@/components/moodboard/moodUtils";
import { cn } from "@/lib/utils";

export const PinCard = ({ pin, onOpen, onFav }) => {
  const src = usePinSrc(pin);
  return (
    <div className="mb-2.5 break-inside-avoid" data-testid={`mood-pin-${pin.id}`}>
      <div className="group relative overflow-hidden rounded-2xl bg-berdua-soft">
        <button onClick={() => onOpen(pin)} data-testid={`mood-pin-open-${pin.id}`} className="block w-full" aria-label={pin.caption || "Lihat foto"}>
          {src ? (
            <img src={src} alt={pin.caption || "Inspirasi"} loading="lazy" className="block w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" style={{ aspectRatio: pin.ratio || "auto" }} />
          ) : (
            <div className="grid aspect-[4/5] place-items-center text-berdua-sub"><ImageOff className="h-6 w-6" /></div>
          )}
        </button>
        <button onClick={() => onFav(pin)} data-testid={`mood-pin-fav-${pin.id}`} aria-label="Favorit"
          className={cn("absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full backdrop-blur-md transition-colors", pin.fav ? "bg-white text-berdua-rose" : "bg-black/25 text-white hover:bg-black/40")}>
          <Heart className="h-4 w-4" fill={pin.fav ? "currentColor" : "none"} />
        </button>
      </div>
      {pin.caption && <p className="mt-1 line-clamp-2 px-0.5 text-[12px] leading-snug text-berdua-ink">{pin.caption}</p>}
    </div>
  );
};

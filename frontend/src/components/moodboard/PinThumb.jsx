import { usePinSrc } from "@/components/moodboard/moodUtils";
import { cn } from "@/lib/utils";

export const PinThumb = ({ pin, className }) => {
  const src = usePinSrc(pin);
  return <span className={cn("block shrink-0 overflow-hidden rounded-lg bg-berdua-soft", className)}>{src && <img src={src} alt="" className="h-full w-full object-cover" />}</span>;
};

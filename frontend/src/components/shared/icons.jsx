import {
  Building2, UtensilsCrossed, Flower2, Camera, Shirt, ClipboardList, Receipt, Mic, Tent, Gift, Gem, Car,
  FileText, Plane, ShieldCheck, Users, Sparkles, Mail, Image, ListChecks, Wallet, Handshake, Tag,
  Landmark, Palette, Sun, Music,
} from "lucide-react";
import { COLORS } from "@/data/constants";

export const ICONS = {
  venue: Building2, utensils: UtensilsCrossed, flower: Flower2, camera: Camera, shirt: Shirt,
  clipboard: ClipboardList, receipt: Receipt, mic: Mic, tent: Tent, gift: Gift, gem: Gem, car: Car,
  file: FileText, plane: Plane, shield: ShieldCheck, users: Users, sparkles: Sparkles, mail: Mail,
  image: Image, list: ListChecks, wallet: Wallet, handshake: Handshake, tag: Tag,
  landmark: Landmark, palette: Palette, sun: Sun, music: Music,
};

export const IconTile = ({ icon, color = "rose", size = "md" }) => {
  const Icon = ICONS[icon] || Tag;
  const c = COLORS[color] || COLORS.rose;
  const dim = size === "sm" ? "h-9 w-9 rounded-xl" : "h-11 w-11 rounded-2xl";
  return (
    <span className={`${dim} grid shrink-0 place-items-center`} style={{ background: c.bg, color: c.fg }}>
      <Icon className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} strokeWidth={1.8} />
    </span>
  );
};

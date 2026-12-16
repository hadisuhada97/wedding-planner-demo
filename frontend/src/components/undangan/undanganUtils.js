import { INVITE_STATUS, inviteStatus } from "@/data/invitation";

export const inviteUrl = (inv, g) => `${window.location.origin}/u/${inv.slug}${g ? `?to=${g.token}` : ""}`;
export const previewUrl = (inv, theme) => `/u/${inv.slug}?preview=1${theme ? `&tema=${theme}` : ""}`;

export const waMessage = (state, g) =>
  (state.invitation.waTemplate || "")
    .replaceAll("{nama}", g.name)
    .replaceAll("{link}", inviteUrl(state.invitation, g))
    .replaceAll("{pasangan}", `${state.profile.nameA} & ${state.profile.nameB}`);

export const waHref = (phone, text) => {
  const p = (phone || "").replace(/\D/g, "").replace(/^0/, "62");
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
};

export const funnel = (guests) => {
  const count = (k) => guests.filter((g) => {
    const s = inviteStatus(g);
    if (k === "terkirim") return s !== "belum";
    if (k === "dibuka") return s === "dibuka" || s === "menjawab";
    return s === k;
  }).length;
  return { total: guests.length, terkirim: count("terkirim"), dibuka: count("dibuka"), menjawab: count("menjawab") };
};

export { INVITE_STATUS, inviteStatus };

export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
};

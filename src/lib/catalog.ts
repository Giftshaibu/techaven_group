import raw from "../data/catalog.json";
export { default as ids } from "../data/systems.json";
export const catalog = raw as [
  category: string,
  title: string,
  price: number,
  description: string,
][];
export const zar = (n: number) =>
  "R" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
export const title = (i: number) => catalog[i][1];
export const price = (i: number) => catalog[i][2];
export const eligible = (i: number) => i !== 14 && i !== 32 && !!catalog[i];
export const phone = "27605490381";
export const whatsapp = (text: string) =>
  "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);

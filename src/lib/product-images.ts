// Solo se sustituyen las fotos originales. Las que suba el administrador se respetan.
const christmasPhotos = new Map([
  ["/torta-de-chocolate.png", "/catalogo-navidad/torta-de-chocolate.png"],
  ["/05ba77c2-6068-47d4-9230-f2adc8dfe213.jpg", "/catalogo-navidad/tres-leches.png"],
  ["/29d9a216-2bd4-4064-aef8-330a95cedb02.jpg", "/catalogo-navidad/brownie-de-chocolate-con-pecanas.png"],
  ["/4589c05c-b9be-4e9c-b01a-19de46d2473f.jpg", "/catalogo-navidad/cheesecake-de-fresa.png"],
  ["/7ea69809-21f1-47fa-9960-36041c2d67d8.jpg", "/catalogo-navidad/cheesecake-de-maracuya.png"],
]);

// Estas fotos cuadradas ya llevan el nombre y el logo en las esquinas.
export function isLabeledPhoto(src: string | null) {
  return src?.startsWith("/catalogo-navidad/") ?? false;
}

export function productImages(slug: string, images: string[]): string[] {
  if (!images.length && slug === "torta-de-chocolate") return ["/catalogo-navidad/torta-de-chocolate.png"];
  return images.map(src => christmasPhotos.get(src) ?? src);
}

// Estas fotos cuadradas ya llevan el nombre y el logo en las esquinas.
export function isLabeledPhoto(src: string | null) {
  return src?.startsWith("/catalogo-navidad/") ?? false;
}

export function productImages(slug: string, images: string[]): string[] {
  if (images.length || slug !== "torta-de-chocolate") return images;
  return ["/torta-de-chocolate.png"];
}

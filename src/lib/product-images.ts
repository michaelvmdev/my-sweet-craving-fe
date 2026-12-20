export function productImages(slug: string, images: string[]): string[] {
  if (images.length || slug !== "torta-de-chocolate") return images;
  return ["/torta-de-chocolate.png"];
}

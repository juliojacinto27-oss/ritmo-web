"use client";
import { getBrowserClient } from "./supabase/browser";
import { MEDIA_BUCKET } from "./env";

export type CropArea = { x: number; y: number; width: number; height: number };

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("No se pudo leer la imagen"));
    img.src = src;
  });
}

const toBlob = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/**
 * Recorta y reduce la imagen en el navegador y la convierte a WebP
 * (o JPG si el navegador no sabe crear WebP, como algunos iPhone).
 */
export async function processImage(src: string, crop: CropArea, maxSide = 1600) {
  const img = await loadImage(src);
  const scale = Math.min(1, maxSide / Math.max(crop.width, crop.height));
  const w = Math.max(1, Math.round(crop.width * scale));
  const h = Math.max(1, Math.round(crop.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, crop.x, crop.y, crop.width, crop.height, 0, 0, w, h);
  let blob = await toBlob(canvas, "image/webp", 0.82);
  let ext = "webp";
  if (!blob || blob.type !== "image/webp") {
    blob = await toBlob(canvas, "image/jpeg", 0.85);
    ext = "jpg";
  }
  if (!blob) throw new Error("No se pudo procesar la imagen");
  return { blob, ext, width: w, height: h };
}

export async function uploadImage(blob: Blob, ext: string, folder: string) {
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await getBrowserClient()
    .storage.from(MEDIA_BUCKET)
    .upload(path, blob, { contentType: blob.type, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(`No se pudo subir la imagen: ${error.message}`);
  return path;
}

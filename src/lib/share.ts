import type { SharedContent } from "./types";

/** Lee los parámetros del share target (o de la URL) y devuelve el contenido. */
export function readSharedContent(search: string): SharedContent {
  const params = new URLSearchParams(search);
  return {
    title: params.get("title"),
    text: params.get("text"),
    url: params.get("url"),
  };
}

const INSTAGRAM_REGEX =
  /https?:\/\/(?:www\.)?instagram\.com\/(?:reel|reels|p|tv)\/[A-Za-z0-9_-]+/i;
const ANY_URL_REGEX = /https?:\/\/[^\s]+/i;

/**
 * Instagram (y muchas apps) meten el enlace dentro de `text`, no en `url`.
 * Buscamos primero un enlace de Instagram y, si no, cualquier URL.
 */
export function extractVideoUrl(shared: SharedContent): string | null {
  const haystack = [shared.url, shared.text, shared.title]
    .filter(Boolean)
    .join(" ");
  const instagram = haystack.match(INSTAGRAM_REGEX);
  if (instagram) return instagram[0];
  const any = haystack.match(ANY_URL_REGEX);
  return any ? any[0] : null;
}

/** Convierte un enlace de reel/post en su URL de incrustación. */
export function toInstagramEmbedUrl(url: string): string | null {
  const match = url.match(INSTAGRAM_REGEX);
  if (!match) return null;
  const clean = match[0].split("?")[0].replace(/\/$/, "");
  return `${clean}/embed`;
}

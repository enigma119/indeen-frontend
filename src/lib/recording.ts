import { zipSync } from "fflate";

/** Safari enregistre en MP4, les autres navigateurs en WebM ou en Ogg. */
export function extensionOf(mimeType: string) {
  if (mimeType.includes("mp4")) return "m4a";
  return mimeType.includes("ogg") ? "ogg" : "webm";
}

/** Une archive avec un fichier par lettre, nommé comme la lettre. */
export async function zipVoices(voices: Record<string, Blob>) {
  const files = await Promise.all(
    Object.entries(voices).map(
      async ([id, blob]) =>
        [
          `${id}.${extensionOf(blob.type)}`,
          new Uint8Array(await blob.arrayBuffer()),
        ] as const,
    ),
  );
  // Le son est déjà compressé : on range les fichiers tels quels.
  return new Blob([zipSync(Object.fromEntries(files), { level: 0 })], {
    type: "application/zip",
  });
}

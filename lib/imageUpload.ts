export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB limit

export function readImageFileWithLimit(
  file: File
): Promise<{ dataUrl?: string; error?: string }> {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve({ error: "Please select a valid image file (PNG, JPG, WebP, etc.)." });
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      resolve({
        error: `Image is ${sizeMb} MB. Maximum allowed file size is 2 MB.`,
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve({ dataUrl: reader.result });
      } else {
        resolve({ error: "Could not read image file." });
      }
    };
    reader.onerror = () => resolve({ error: "Failed to read image file." });
    reader.readAsDataURL(file);
  });
}

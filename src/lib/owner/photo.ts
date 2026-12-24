export async function preparePhoto(file: File) {
  if (
    !["image/webp", "image/jpeg", "image/png"].includes(file.type) ||
    file.size > 10 * 1024 * 1024
  )
    throw Error("Choose a JPG, PNG or WebP up to 10 MB.");

  const image = await createImageBitmap(file);

  try {
    const ratio = Math.min(1, 1280 / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));
    const ctx = canvas.getContext("2d");

    if (!ctx) throw Error("Image preview unavailable.");

    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    // Leave room for all eight images in one JSON request.
    for (const quality of [0.84, 0.74, 0.62, 0.5]) {
      const photo = canvas.toDataURL("image/jpeg", quality);
      if (photo.length <= 480000) return photo;
    }

    const small = document.createElement("canvas");
    small.width = Math.max(1, Math.round(canvas.width * 0.6));
    small.height = Math.max(1, Math.round(canvas.height * 0.6));
    const context = small.getContext("2d");
    if (!context) throw Error("Image preview unavailable.");
    context.drawImage(canvas, 0, 0, small.width, small.height);
    return small.toDataURL("image/jpeg", 0.65);
  } finally {
    image.close();
  }
}

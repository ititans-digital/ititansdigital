import { uploadPicture } from "@/app/admin/actions";

const kept = ["image/png", "image/jpeg", "image/webp"];
const widest = 1600;
const maxSize = 4 * 1024 * 1024;

/** Pictures in what was pasted: a screenshot, a copied picture, or picture files. */
export const picturesIn = (clipboard) =>
  [...(clipboard?.files ?? [])].filter((file) => file.type.startsWith("image/"));

/** The copied picture, for a button. The browser may ask for permission first. */
export async function copiedPicture() {
  let items;
  try {
    items = await navigator.clipboard.read();
  } catch {
    return { problem: "Your browser didn’t let us read it. Click in the box above and press Ctrl+V instead." };
  }
  for (const item of items) {
    const type = item.types.find((name) => name.startsWith("image/"));
    if (type) return { file: new File([await item.getType(type)], "image", { type }) };
  }
  return { problem: "There is no copied picture. Copy a picture or take a screenshot first." };
}

/** Copied pictures are large PNG files. This makes them WebP and at most 1600 pixels wide, so pages stay fast. */
async function lighter(file) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, widest / picture.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  const small = await new Promise((done) => canvas.toBlob(done, "image/webp", 0.86));
  if (!small || (scale === 1 && kept.includes(file.type) && file.size <= small.size)) return file;
  return small;
}

/** Uploads a pasted picture. Gives { address } or { problem }. */
export async function uploadPasted(file) {
  let picture;
  try {
    picture = await lighter(file);
  } catch {
    return { problem: "This picture can’t be read. Use a PNG, JPG or WebP picture." };
  }
  if (picture.size > maxSize) return { problem: "The picture is over 4 MB. Make it smaller first." };
  // Browsers call every copied picture "image.png".
  const name = /^image(\.\w+)?$/.test(file.name) ? "pasted-picture" : file.name;
  const form = new FormData();
  form.set("file", new File([picture], name, { type: picture.type }));
  try {
    const reply = await uploadPicture(form);
    return reply.ok ? { address: reply.address } : { problem: reply.problems.join(" ") };
  } catch {
    return { problem: "The picture could not be uploaded. Check your connection and paste it again." };
  }
}

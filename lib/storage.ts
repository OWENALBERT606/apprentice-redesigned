import { UTApi } from "uploadthing/server";

/** Pictures go to UploadThing once UPLOADTHING_TOKEN is set; until then they stay in the database. */
export const usesUploadThing = () => Boolean(process.env.UPLOADTHING_TOKEN);

const api = () => new UTApi();

export type StoredPicture =
  | { type: string; width: number; height: number; data: Uint8Array<ArrayBuffer> }
  | { type: string; width: number; height: number; url: string; key: string };

type Picture = { data: Uint8Array<ArrayBuffer>; type: string; width: number; height: number };

/** Uploads the picture, or keeps its bytes for the database when UploadThing isn't set up. */
export async function storePicture(picture: Picture): Promise<StoredPicture> {
  if (!usesUploadThing()) return picture;
  const ext = picture.type.split("/")[1];
  const file = new File([picture.data], `photo.${ext}`, { type: picture.type });
  const result = await api().uploadFiles(file);
  if (result.error || !result.data) {
    console.error("UploadThing upload failed:", result.error?.message);
    throw new Error("The picture could not be uploaded. Try again in a moment.");
  }
  return {
    type: picture.type,
    width: picture.width,
    height: picture.height,
    url: result.data.ufsUrl ?? result.data.url,
    key: result.data.key,
  };
}

/** Removes pictures from UploadThing. A failure is logged, not shown: the row is already gone. */
export async function deleteStored(keys: string[]) {
  if (!keys.length || !usesUploadThing()) return;
  try {
    await api().deleteFiles(keys);
  } catch (error) {
    console.error("UploadThing delete failed:", error);
  }
}

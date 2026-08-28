import { api } from "../api";

export interface UploadedImage {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

/** Read a picked file into the base64 data URI the API expects. */
function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}

/** Roughly the payload size the API accepts once base64 inflates the bytes. */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/** Uploads to Cloudinary and returns the hosted URL to store on the record. */
export async function uploadImage(file: File, folder?: string): Promise<UploadedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("That image is larger than 5MB. Please choose a smaller file.");
  }

  const { data } = await api.post<UploadedImage>("/admin/uploads", {
    file: await fileToDataUri(file),
    folder,
  });
  return data;
}

export async function deleteImage(publicId: string): Promise<void> {
  await api.delete(`/admin/uploads/${encodeURIComponent(publicId)}`);
}

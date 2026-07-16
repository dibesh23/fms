import fs from "fs";
import path from "path";
import { env } from "../../config/env";
import { StorageService, UploadResult } from "./StorageService";

export class LocalStorageProvider implements StorageService {
  async upload(
    file: Express.Multer.File,
    folder: string,
  ): Promise<UploadResult> {
    const uploadDir = path.join(process.cwd(), env.LOCAL_UPLOAD_PATH, folder);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const fileName = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadDir, fileName);
    fs.writeFileSync(filePath, file.buffer);

    const storageKey = path.join(folder, fileName).replace(/\\/g, "/");

    return {
      storageKey,
      storageUrl: `/uploads/${storageKey}`,
      provider: "local",
    };
  }

  async delete(storageKey: string): Promise<void> {
    const filePath = path.join(
      process.cwd(),
      env.LOCAL_UPLOAD_PATH,
      storageKey,
    );
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

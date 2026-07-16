import { env } from "../../config/env";
import { StorageService } from "./StorageService";
import { LocalStorageProvider } from "./LocalStorageProvider";

export function getStorageProvider(): StorageService {
  switch (env.STORAGE_PROVIDER) {
    case "local":
      return new LocalStorageProvider();
    default:
      throw new Error(`Unsupported storage provider: ${env.STORAGE_PROVIDER}`);
  }
}

import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// Cấu hình alias cho đường dẫn tuyệt đối
import { fileURLToPath } from "node:url";
import path from "node:path";

// Lấy đường dẫn gốc của dự án
const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  // Có thể bạn đang có dòng này
  base: "/",

  integrations: [react()],

  // Thêm cấu hình Vite để sử dụng alias
  vite: {
    resolve: {
      alias: {
        "@components": path.resolve(__dirname, "./src/components"),
      },
    },
  },
});

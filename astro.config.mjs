// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // 部署地址：GitHub Pages 项目页 allenli178.github.io/Astron/
  // 以后接上自定义域名，改成 https://zishu.dev 并把 base 去掉即可
  site: "https://allenli178.github.io/Astron",
  // 项目页挂在仓库子路径下，站内根路径都要带上这一段
  base: "/Astron",
});

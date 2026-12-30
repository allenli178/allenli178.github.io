// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // 部署地址：仓库名与用户名一致（allenli178.github.io），站点挂在根域
  // 以后接上自定义域名，把 site 改成 https://zishu.dev 即可，base 保持不设
  site: "https://allenli178.github.io",
});

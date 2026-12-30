/**
 * 站内路径的 base 前缀。
 *
 * 部署在 GitHub Pages 项目页（allenli178.github.io/Astron/）时，
 * astro.config 里的 base 是 "/Astron"，所有根路径链接都得带上这一段；
 * 以后换成自定义域名时把 base 去掉，这里的代码一行都不用改。
 */

/** Astro 注入的 base，永远以 / 结尾：根部署是 "/"，子路径是 "/Astron/" */
export const BASE = import.meta.env.BASE_URL;

/** 去掉结尾斜杠后的 base：根部署是 ""，子路径是 "/Astron" */
const bare = BASE.endsWith("/") ? BASE.slice(0, -1) : BASE;

/** 给站内绝对路径补上 base 前缀 */
export function withBase(path: string): string {
  if (!path.startsWith("/")) return path;
  if (path === "/") return `${bare}/`;
  return `${bare}${path}`;
}

/** 去掉路径里的 base 前缀，用来判断当前在哪一页 */
export function stripBase(pathname: string): string {
  if (!bare) return pathname;
  if (pathname === bare) return "/";
  if (pathname.startsWith(`${bare}/`)) return pathname.slice(bare.length);
  return pathname;
}

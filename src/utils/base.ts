/**
 * 站内路径的 base 前缀。
 *
 * 站点挂在根域（allenli178.github.io）时 astro.config 不设 base，
 * 这里的 withBase 就是原样返回；
 * 万一以后改挂到子路径，只要在 astro.config 里加上 base，
 * 所有根路径链接会自动带上这一段，一行都不用改。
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

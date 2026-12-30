import { describe, expect, it } from "vite-plus/test";
import { site } from "../src/config/site";
import { estimateReadMinutes, formatDate, formatShortDate } from "../src/utils/date";

const isUsableHref = (href: string) =>
  href.startsWith("http://") ||
  href.startsWith("https://") ||
  href.startsWith("mailto:") ||
  href.startsWith("/") ||
  href.startsWith("#");

/** 全部内容文件的原始文本，用于检查占位文案 */
const contentFiles = import.meta.glob("../src/content/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

describe("站点配置", () => {
  it("必填信息完整", () => {
    expect(site.name).toBeTruthy();
    expect(site.latin).toBeTruthy();
    expect(site.email).toContain("@");
    expect(site.nav.length).toBeGreaterThan(0);
    expect(site.stack.length).toBeGreaterThan(0);
    expect(site.interests.length).toBeGreaterThan(0);
    expect(site.experience.length).toBeGreaterThan(0);
  });

  it("配置里不留占位文案", () => {
    const dumped = JSON.stringify(site);
    expect(dumped).not.toContain("待补充");
    expect(dumped).not.toContain("待替换");
    expect(dumped).not.toContain("example.com");
  });

  it("邮箱是本人确认过的地址", () => {
    expect(site.email).toBe("allenli178@qq.com");
  });

  it("导航路径不重复", () => {
    const hrefs = site.nav.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("社交链接都是可用的形式", () => {
    for (const social of site.socials) {
      expect(isUsableHref(social.href)).toBe(true);
      expect(social.icon).toBeTruthy();
    }
  });
});

describe("内容集合", () => {
  const names = Object.keys(contentFiles);

  it("文章与项目里都没有占位文案", () => {
    for (const [name, content] of Object.entries(contentFiles)) {
      expect(content, `${name} 含占位文案`).not.toContain("待补充");
    }
  });

  it("收录数量与站点一致", () => {
    const notes = names.filter((name) => name.includes("/blog/"));
    const projects = names.filter((name) => name.includes("/projects/"));
    expect(notes.length).toBe(4);
    expect(projects.length).toBe(3);
  });
});

describe("日期工具", () => {
  it("输出可读的中文日期", () => {
    expect(formatDate(new Date("2026-12-29T00:00:00Z"))).toContain("2026");
  });

  it("短日期不带斜杠", () => {
    const short = formatShortDate(new Date("2026-12-29T00:00:00Z"));
    expect(short).not.toContain("/");
    expect(short).toContain("2026");
  });

  it("阅读时长按字数估算且不低于 1 分钟", () => {
    expect(estimateReadMinutes("")).toBe(1);
    expect(estimateReadMinutes("字".repeat(2500))).toBe(5);
  });
});

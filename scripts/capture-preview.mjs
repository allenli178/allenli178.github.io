/**
 * 生成站点预览图（开发用）。
 * 用法：先启动 astro dev，然后 node scripts/capture-preview.mjs
 * 需要本机存在 Edge / Chrome。
 */
import { writeFile, mkdir, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const SITE = process.env.SITE_URL ?? "http://localhost:4321";
// 站点挂在 base 子路径下（见 astro.config 的 base），预览地址要带上前缀
const BASE = process.env.SITE_BASE ?? "/Astron";
const OUT = new URL("../preview/", import.meta.url).pathname;
const PORT = 9343;

const BROWSERS = [
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];

const browserPath = BROWSERS.find((p) => existsSync(p));
if (!browserPath) {
  console.error("未找到 Edge 或 Chrome，无法生成预览图");
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 上一次如果被中断，浏览器可能还占着调试端口与 profile 目录，先清掉
const PROFILE = "/tmp/astro-preview-profile";
await rm(PROFILE, { recursive: true, force: true }).catch(() => {});

const proc = spawn(
  browserPath,
  [
    "--headless=new",
    // headless 下必须用 SwiftShader 才有 WebGL，否则关于页只能拍到降级版标题
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--hide-scrollbars",
    // 这几个参数会压掉 Edge 自己的悬浮按钮，避免混进预览图
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-features=msEdgeSidebar,msEdgeSidebarV2,EdgeSidebar",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    "about:blank",
  ],
  { stdio: "ignore", detached: true },
);

async function targets() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page;
    } catch {
      /* 还没起来 */
    }
    await sleep(250);
  }
  throw new Error("无法连接浏览器调试端口");
}

const page = await targets();
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));

let seq = 0;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) {
      reject(new Error(JSON.stringify(msg.error)));
    } else {
      resolve(msg.result);
    }
  }
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await send("Page.enable");
await mkdir(OUT, { recursive: true });

const shots = [
  { file: "01-home-hero.png", url: "/", scroll: 0, width: 1440, height: 900 },
  { file: "02-home-duty.png", url: "/", scrollTo: '[data-sec="1"]', width: 1440, height: 900 },
  { file: "03-home-rack.png", url: "/", scrollTo: '[data-sec="2"]', width: 1440, height: 900 },
  { file: "04-home-notes.png", url: "/", scrollTo: '[data-sec="3"]', width: 1440, height: 900 },
  { file: "05-blog.png", url: "/blog/", scroll: 0, width: 1440, height: 1050 },
  {
    file: "06-post.png",
    url: "/blog/grid-and-the-middle-breakpoint/",
    scroll: 0,
    width: 1440,
    height: 1100,
  },
  { file: "07-projects.png", url: "/projects/", scroll: 0, width: 1440, height: 1000 },
  {
    file: "08-project-detail.png",
    url: "/projects/terminal/",
    scroll: 0,
    width: 1440,
    height: 1150,
  },
  { file: "09-about.png", url: "/about/", scroll: 0, width: 1440, height: 1500, wait: 9000 },
  { file: "10-404.png", url: "/404", scroll: 0, width: 1440, height: 760 },
  { file: "11-home-mobile.png", url: "/", scroll: 0, width: 390, height: 844, mobile: true },
  { file: "12-blog-mobile.png", url: "/blog/", scroll: 0, width: 390, height: 844, mobile: true },
  // 关于页的粒子宇宙：星云点亮
  {
    file: "13-about-nebula.png",
    url: "/about/",
    scroll: 0,
    width: 1440,
    height: 900,
    wait: 9000,
    hover: '.field-node[data-node="01"] .field-dot',
  },
  // 关于页的档案卷宗：错峰揭示 / 核验戳 / 通信板
  {
    file: "14-about-principles.png",
    url: "/about/",
    scrollTo: '[data-sec="1"]',
    width: 1440,
    height: 900,
    wait: 7000,
  },
  {
    file: "15-about-log.png",
    url: "/about/",
    scrollTo: '[data-sec="3"]',
    width: 1440,
    height: 820,
    wait: 7000,
  },
  {
    file: "16-about-cta.png",
    url: "/about/",
    scrollTo: '[data-sec="4"]',
    width: 1440,
    height: 760,
    wait: 7000,
  },
  {
    file: "17-about-mobile-log.png",
    url: "/about/",
    scrollTo: '[data-sec="3"]',
    width: 390,
    height: 844,
    mobile: true,
    wait: 7000,
  },
  {
    file: "18-projects-mobile.png",
    url: "/projects/",
    scroll: 0,
    width: 390,
    height: 844,
    mobile: true,
  },
  {
    file: "19-post-mobile.png",
    url: "/blog/grid-and-the-middle-breakpoint/",
    scroll: 0,
    width: 390,
    height: 844,
    mobile: true,
  },
  // 详情页的关联档案与封条
  {
    file: "20-post-related.png",
    url: "/blog/grid-and-the-middle-breakpoint/",
    scrollTo: ".rel",
    width: 1440,
    height: 760,
    wait: 3200,
  },
  {
    file: "21-project-end.png",
    url: "/projects/terminal/",
    scrollTo: ".rel",
    width: 1440,
    height: 760,
    wait: 3200,
  },
  // 底板：整站页脚
  {
    file: "22-footer.png",
    url: "/blog/",
    scrollTo: ".foot",
    width: 1440,
    height: 620,
    wait: 3200,
  },
  {
    file: "23-footer-mobile.png",
    url: "/blog/",
    scrollTo: ".foot",
    width: 390,
    height: 844,
    mobile: true,
    wait: 3200,
  },
];

for (const shot of shots) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: shot.width,
    height: shot.height,
    deviceScaleFactor: 1,
    mobile: Boolean(shot.mobile),
  });
  await send("Page.navigate", { url: SITE + BASE + shot.url });
  await sleep(shot.wait ?? 2600);
  // 等字体加载并渲染两帧，避免截到尚未 reveal 的空白帧
  await send("Runtime.evaluate", {
    expression:
      "document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))",
    awaitPromise: true,
  });
  await sleep(700);
  // 开发工具栏会挡住画面，截图前摘掉
  await send("Runtime.evaluate", {
    expression: "document.querySelector('astro-dev-toolbar')?.remove()",
  });
  if (shot.hover) {
    // 把指针放到天上那颗主星上，星云会收紧转橙
    const point = await send("Runtime.evaluate", {
      expression: `(function(){
        var el = document.querySelector(${JSON.stringify(shot.hover)});
        if (!el) return null;
        var r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      })()`,
      returnByValue: true,
    });
    const p = point.result?.value;
    if (p) {
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y, buttons: 0 });
      await sleep(1400);
    }
  }
  if (shot.scroll > 0) {
    await send("Runtime.evaluate", {
      expression: `window.scrollTo({ top: ${shot.scroll}, behavior: "instant" })`,
    });
    await sleep(1400);
  }
  // 按区块定位：错峰揭示与页位指示需要滚动后才看得见
  if (shot.scrollTo) {
    await send("Runtime.evaluate", {
      expression: `window.scrollTo({ top: document.querySelector(${JSON.stringify(shot.scrollTo)}).offsetTop - 60, behavior: "instant" })`,
    });
    await sleep(1800);
  }
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  await writeFile(OUT + shot.file, Buffer.from(data, "base64"));
  console.log("saved", shot.file);
}

ws.close();
try {
  process.kill(-proc.pid);
} catch {
  proc.kill();
}

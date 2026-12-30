/**
 * 站点唯一配置源。
 * 改名字、简介、社交链接、导航、研究方向 —— 只改这个文件就够了。
 */
export const site = {
  name: "子殊",
  latin: "ZISHU",
  title: "子殊 · 大模型与具身智能",
  role: "研究大模型与具身智能",
  tagline: "研究模型如何理解世界，并在世界里行动。",
  description:
    "子殊的个人研究站点：大模型、具身智能与智能体。记录模型从预测下一个词，到预测下一步动作的路径。",
  email: "allenli178@qq.com",
  location: "中国 · 上海",
  /** 坐标标注 */
  place: "SHANGHAI · 31.23°N",
  status: "把模型放进环境里，看它能不能自己走出来。",
  avatar: "/avatar.svg",
  archiveNo: "ZS-0001",
  nav: [
    { label: "首页", href: "/" },
    { label: "文章", href: "/blog/" },
    { label: "项目", href: "/projects/" },
    { label: "关于", href: "/about/" },
  ],
  socials: [
    { label: "邮箱", href: "mailto:allenli178@qq.com", icon: "mail" },
    { label: "RSS", href: "/rss.xml", icon: "rss" },
  ],
  /** 关键词 */
  stack: ["大模型", "具身智能", "智能体", "世界模型"],
  /** 在意的事，写短句 */
  interests: [
    "大模型如何从语言走向行动。",
    "智能体如何在环境里闭环。",
    "评估智能，要看它能不能在真实世界里成事。",
  ],
  /** 履历只留确认过的条目 */
  experience: [
    {
      period: "现在",
      role: "研究大模型与具身智能",
      desc: "关注模型如何从理解语言，走到感知环境、做出决策，并把动作落回物理世界。",
    },
    {
      period: "接下来",
      role: "把想法放进环境里",
      desc: "继续做智能体与具身方向的探索，让模型在真实任务里闭环。",
    },
  ],
  /**
   * 研究坐标：横轴 语言(0) → 行动(100)，纵轴 虚拟(0) → 物理(100)。
   * x / y 是方向标记在坐标图上的位置（百分比）。
   */
  directions: [
    {
      id: "llm",
      no: "01",
      title: "大模型",
      latin: "Large Language Models",
      x: 22,
      y: 30,
      blurb: "关心模型如何推理、规划、调用工具，以及后训练怎样把能力磨成可靠的行为。",
      tags: ["推理", "后训练", "工具调用"],
    },
    {
      id: "embodied",
      no: "02",
      title: "具身智能",
      latin: "Embodied Intelligence",
      x: 76,
      y: 74,
      blurb: "让模型感知环境、做出决策，并把动作落回物理世界。感知—决策—行动，每一步都要闭环。",
      tags: ["感知", "决策", "行动"],
    },
    {
      id: "world",
      no: "03",
      title: "世界模型",
      latin: "World Models",
      x: 60,
      y: 24,
      blurb: "预测环境的下一步，而不只是下一个 token。先在脑子里走一遍，再到现实里走一遍。",
      tags: ["预测", "仿真", "表征"],
    },
    {
      id: "agents",
      no: "04",
      title: "智能体",
      latin: "Agents",
      x: 36,
      y: 64,
      blurb: "记忆、规划与行动之间的接口。让它记得做过什么，也知道下一步该做什么。",
      tags: ["记忆", "规划", "闭环"],
    },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
export type Social = (typeof site.socials)[number];
export type Direction = (typeof site.directions)[number];

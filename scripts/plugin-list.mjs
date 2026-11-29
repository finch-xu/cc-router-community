// 由 index.json 的条目生成插件列表 PLUGINS.md / PLUGINS.en.md / PLUGINS.ja.md (README 里链到这里)。
// 只由 check.mjs --write 调用 (合并到 main 后 CI 跑), 与 index.json 一起由机器人提交, 不要手改。
// 输出是确定的 (不含生成时间), 内容不变就不改文件, 免得每次发布都产生无意义的提交。
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** 分组顺序与 README 的插件类型表一致。 */
const TYPE_ORDER = ["theme", "receipt", "provider", "pricing", "rules", "notifier", "search"];

const LANGS = [
  {
    file: "PLUGINS.md",
    lang: "zh",
    title: "插件列表",
    intro: (n) => `目前共 ${n} 个插件，都可以在 cc-router 的「插件」页面里直接安装。想做自己的插件，请看 [README](README.md)。`,
    types: { theme: "界面主题", receipt: "小票主题", provider: "厂商", pricing: "计价", rules: "规则", notifier: "通知", search: "联网搜索" },
    cols: ["插件", "简介", "作者", "版本", "更新于"],
    shots: "截图",
    minApp: (v) => `需 cc-router ${v}+`,
    empty: "目录里还没有插件。",
  },
  {
    file: "PLUGINS.en.md",
    lang: "en",
    title: "Plugin list",
    intro: (n) => `${n} ${n === 1 ? "plugin" : "plugins"} so far, all installable from the **Plugins** page in cc-router. To make your own, see the [README](README.en.md).`,
    types: { theme: "UI themes", receipt: "Receipt themes", provider: "Providers", pricing: "Pricing", rules: "Rules", notifier: "Notifiers", search: "Web search" },
    cols: ["Plugin", "Description", "Author", "Version", "Updated"],
    shots: "screenshots",
    minApp: (v) => `needs cc-router ${v}+`,
    empty: "No plugins yet.",
  },
  {
    file: "PLUGINS.ja.md",
    lang: "ja",
    title: "プラグイン一覧",
    intro: (n) => `現在 ${n} 個のプラグインがあり、どれも cc-router の「プラグイン」ページから直接インストールできます。自分で作る方法は [README](README.ja.md) をご覧ください。`,
    types: { theme: "UI テーマ", receipt: "レシートテーマ", provider: "プロバイダー", pricing: "料金表", rules: "ルール", notifier: "通知", search: "Web 検索" },
    cols: ["プラグイン", "説明", "作者", "バージョン", "更新日"],
    shots: "スクリーンショット",
    minApp: (v) => `cc-router ${v} 以上が必要`,
    empty: "まだプラグインはありません。",
  },
];

const NAV = "[中文](PLUGINS.md) · [English](PLUGINS.en.md) · [日本語](PLUGINS.ja.md)";

/** 多语字段按 当前语言 → en → zh → 任意一个 取值; 纯字符串原样返回。 */
function pick(v, lang) {
  if (typeof v === "string") return v;
  if (!v || typeof v !== "object") return "";
  return v[lang] ?? v.en ?? v.zh ?? Object.values(v).find((x) => typeof x === "string") ?? "";
}

/** 表格单元格: 去换行, 转义竖线。 */
const cell = (s) => String(s ?? "").replace(/\r?\n+/g, " ").replace(/\|/g, "\\|").trim();

const day = (iso) => (iso ? iso.slice(0, 10) : "—");

const sourceUrl = (p) => `https://github.com/${p.repo}/tree/${p.latest.commit}${p.path ? `/${p.path}` : ""}`;

/** 组内按最近更新排在前面, 同一时间按 id 排, 保证输出稳定。 */
const byRecent = (a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") || a.id.localeCompare(b.id);

export function renderPluginList(plugins, L) {
  const live = plugins.filter((p) => !p.revoked);
  const out = [
    "<!-- 本文件由 CI (scripts/check.mjs --write) 根据 index.json 自动生成, 请勿手改 -->",
    `# ${L.title}`,
    "",
    NAV,
    "",
    live.length ? L.intro(live.length) : L.empty,
  ];
  const known = TYPE_ORDER.filter((t) => live.some((p) => p.type === t));
  const extra = [...new Set(live.map((p) => p.type))].filter((t) => !TYPE_ORDER.includes(t)).sort();
  for (const type of [...known, ...extra]) {
    const group = live.filter((p) => p.type === type).sort(byRecent);
    out.push("", `## ${L.types[type] ?? type} (${group.length})`, "", `| ${L.cols.join(" | ")} |`, `|${L.cols.map(() => "---").join("|")}|`);
    for (const p of group) {
      const shots = p.screenshots?.length ? ` · [${L.shots}](${p.screenshots[0]})` : "";
      const name = `[**${cell(pick(p.name, L.lang))}**](${sourceUrl(p)})<br>\`${p.id}\`${shots}`;
      const version = p.latest.minApp ? `${p.latest.version}<br><sub>${L.minApp(p.latest.minApp)}</sub>` : p.latest.version;
      out.push(`| ${name} | ${cell(pick(p.description, L.lang))} | ${cell(pick(p.author, L.lang)) || "—"} | ${version} | ${day(p.updatedAt)} |`);
    }
  }
  return `${out.join("\n")}\n`;
}

/** 写出三份列表, 返回内容有变化的文件名。 */
export function writePluginList(root, plugins) {
  const changed = [];
  for (const L of LANGS) {
    const file = join(root, L.file);
    const next = renderPluginList(plugins, L);
    if (existsSync(file) && readFileSync(file, "utf8") === next) continue;
    writeFileSync(file, next);
    changed.push(L.file);
  }
  return changed;
}

# 联网搜索插件格式参考

联网搜索插件 = 一份 `search.json`，**不含任何可执行代码**。它接管 Claude Code 的联网搜索子请求（WebSearch 工具发出的、`tools` 里**恰好一个** `web_search_*` 工具的 `/v1/messages` 请求），改由下面两种做法之一完成：

- **`api`**：cc-router 调厂商的独立搜索接口，把结果映射成 Claude Code 认得的 `web_search_tool_result` 返回。不消耗模型 token。
- **`model`**：把请求交给用户选定的订阅和模型，由上游在服务端执行搜索（上游必须原生支持 `web_search_*` 工具，如 Anthropic、DeepSeek）。

主对话每轮都带全部工具，不会被接管。

权威定义在 cc-router 仓库的 [`src-tauri/crates/cc-router-plugin-spec/src/search_plugin.rs`](https://github.com/finch-xu/cc-router/blob/main/src-tauri/crates/cc-router-plugin-spec/src/search_plugin.rs)；完整范例：[`search-deepseek`](https://github.com/finch-xu/cc-router/tree/main/examples/plugins/search-deepseek)（两种做法可切换）、[`search-kimi`](https://github.com/finch-xu/cc-router/tree/main/examples/plugins/search-kimi)（只有 api）、[`search-model`](https://github.com/finch-xu/cc-router/tree/main/examples/plugins/search-model)（只有 model）。

## 安全边界

- **插件不能自带密钥。** Key 只来自用户在参数里选的一条订阅（`type: "subscription"`）。
- `api` 做法的搜索接口地址必须是字面量 `https://` URL，不能带占位符；运行时还要求这个地址的 host **等于所选订阅自己的 base_url host**，否则拒绝发送。所以订阅的 Key 只会发往它本来就在用的厂商域名。
- 安装确认框与本仓库的 CI 会列出插件会连接的域名、支持的做法和 Key 可以来自哪些厂商。
- 安装后**默认停用**；更新若新增域名、新增做法或放宽 Key 来源，会自动停用，等用户重新确认。

## 文件

`cc-router-plugin.json`：

```json
{
  "manifest": 1,
  "id": "search-example",
  "type": "search",
  "version": "1.0.0",
  "name": { "zh": "示例联网搜索", "en": "Example web search" },
  "author": "your-name",
  "entry": "search.json",
  "assets": []
}
```

- `entry` 必须是 `.json`，`assets` 必须为空。
- 每个搜索插件在 app 里对外是一个虚拟模型 `model-<插件 id>`，显示在「自定义虚拟模型」页的「社区插件」卡片里。

## `search.json`

```json
{
  "searchApi": 1,
  "params": [ … ],
  "mode": "mode",
  "backends": {
    "api":   { … },
    "model": { … }
  }
}
```

| 字段 | 说明 |
|---|---|
| `searchApi` | 固定为 `1` |
| `params` | 用户在插件设置里填的参数，最多 12 个；**每个参数都必须被用到** |
| `backends` | `api` 与 `model` 至少一个 |
| `mode` | 两种做法都声明时必填：一个 `enum` 参数的 id，取值必须恰好是 `["api", "model"]` |

### 参数

```json
{ "id": "key", "type": "subscription", "providers": ["deepseek"], "label": { "zh": "使用哪条订阅", "en": "Subscription" } }
```

| `type` | 额外字段 | 说明 |
|---|---|---|
| `subscription` | `providers`（厂商 id 数组） | 用户选一条订阅，值是订阅 id。`providers` 为空 = 任意透传（`api_key`）订阅；`api` 做法用到的 key 参数**必须**列出厂商。不能设默认值 |
| `string` | — | |
| `number` | `min` / `max` | 整数 |
| `bool` | — | |
| `enum` | `values`、可选 `value_labels`（取值 → 多语言文字） | |

通用字段：`id`、`label`（多语言，可只写部分语言）、`default`、`optional`。没有默认值又不是 `optional` 的参数为必填，缺了插件不能启用。

### `backends.api`

```json
{
  "key": "key",
  "endpoints": {
    "deepseek": { "anthropic_endpoint": "https://api.deepseek.com/v1/tools/search" }
  },
  "auth": { "header": "authorization", "format": "Bearer {api_key}" },
  "body": {
    "query": { "from": "query", "max_chars": 128 },
    "ori_question": { "from": "question", "max_chars": 128, "optional": true },
    "count": { "from": "params.count" }
  },
  "domain_filter": { "mode": "query_operator", "template": "site:{domain}" },
  "response": {
    "results": "$.results",
    "title": "$.title",
    "url": "$.url",
    "content": ["$.summary", "$.snippet"],
    "page_age": "$.date",
    "sort_desc": "$.rerank_score",
    "empty_on_status": [404]
  }
}
```

| 字段 | 说明 |
|---|---|
| `key` | `subscription` 参数的 id |
| `endpoints` | 厂商 id → 端点 id → 搜索接口 URL。按所选订阅的厂商与端点取地址；厂商必须是 key 参数 `providers` 的子集 |
| `auth` | 可省略，默认 `authorization: Bearer {api_key}`；`format` 里 `{api_key}` 恰好出现一次 |
| `body` | POST 的 JSON 请求体，最多 16 个字段。每个字段 `{ "from": "query" \| "question" \| "params.<id>" }` 或 `{ "value": 字面量 }`，可加 `max_chars`（1–4096，按字符截断）与 `optional`（值缺失时省略该字段）。**必须有一个字段取 `from: query`** |
| `domain_filter` | 可选。Claude Code 工具里的 `allowed_domains` 怎么传：`{ "mode": "param", "field": "sites", "max": 5 }` 作为数组字段传，或 `{ "mode": "query_operator", "template": "site:{domain}" }` 拼进搜索词。`blocked_domains` 一律由 cc-router 事后过滤 |
| `response` | 结果映射，见下 |

`from` 的取值：

- `query`：搜索词（Claude Code 请求里去掉 `Perform a web search for the query:` 前缀后的文字）。
- `question`：用户原问题，拿不到时该字段省略（需配 `optional: true`）。
- `params.<id>`：已声明参数的值（`subscription` 参数不能用）。

`response` 的路径是 JSON 路径子集（与厂商插件的声明式余额相同，`$.a.b`、`$.a[0]`）：

| 字段 | 说明 |
|---|---|
| `results` | 结果数组的位置（相对响应体） |
| `title` / `url` | 相对每一项；只保留 http(s) 链接 |
| `content` | 正文的备选列表，依次取第一个非空的。每项是路径，或 `{ "join": "$.chunks", "item": "$.text", "max_chars": 1500 }`（把数组每项的字段用换行拼起来） |
| `page_age` | 可选，日期 |
| `sort_desc` | 可选，按这个数字字段从大到小排序 |
| `empty_on_status` | 可选，这些 HTTP 状态码当作「没有结果」而不是失败 |

结果最多 50 条，数量由请求体里的参数决定。

### `backends.model`

```json
{ "key": "key", "model": "model", "thinking": "thinking" }
```

| 字段 | 说明 |
|---|---|
| `key` | `subscription` 参数的 id |
| `model` | `string` 参数的 id，发给上游的模型名 |
| `thinking` | 可选，`bool` 参数的 id；为假时 cc-router 写入 `thinking: disabled`（搜索更快、更省 token） |

## 本地校验

```bash
git clone --depth 1 https://github.com/finch-xu/cc-router
cd cc-router/src-tauri
cargo run -p cc-router-plugin-spec --bin ccr-plugin-check -- /path/to/your-plugin
```

输出 `"ok": true` 即通过；`capabilities` 里是会连接的域名、做法与 Key 来源，与 app 安装确认框显示的是同一份。

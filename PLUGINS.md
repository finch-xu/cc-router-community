<!-- 本文件由 CI (scripts/check.mjs --write) 根据 index.json 自动生成, 请勿手改 -->
# 插件列表

[中文](PLUGINS.md) · [English](PLUGINS.en.md) · [日本語](PLUGINS.ja.md)

目前共 21 个插件，都可以在 cc-router 的「插件」页面里直接安装。想做自己的插件，请看 [README](README.md)。

## 界面主题 (1)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**晒太阳的麻雀**](https://github.com/finch-xu/cc-router/tree/aa9c901af88334183a32825048d99bbef12d884e/examples/plugins/sparrow-sun)<br>`sparrow-sun` · [截图](media/sparrow-sun/shot-1.png) | 内置「麻雀」主题的插件版，示范 theme.json 的写法。 | cc-router | 1.0.0 | 2026-11-22 |

## 小票主题 (1)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**麻雀面包房**](https://github.com/finch-xu/cc-router/tree/45fae26d8c95ffb1267b4a6703fea71312e78179/examples/plugins/receipt-sparrow-bakery)<br>`receipt-sparrow-bakery` · [截图](media/receipt-sparrow-bakery/shot-1.png) | 每天新鲜出炉的 token。小票插件的写法示范：循环、条件、二维码、logo 与内置字体。 | cc-router | 1.0.2 | 2026-11-22 |

## 厂商 (5)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**伍六七API**](https://github.com/feng2026-3/cc-router-provider-vooqi/tree/64b7299485ebbf018c2c8835d529ae6306560438)<br>`vooqi` | 通过伍六七API的原生 Anthropic Messages 接口连接 Claude 分组。 | feng2026-3 | 1.0.0 | 2027-01-01 |
| [**Kunavo 消息接口**](https://github.com/cooldk/kunavo-examples/tree/c4b11149435cb2a26f7d00b9379c2a2929ff18d3/cc-router-kunavo)<br>`kunavo-messages` | 使用原生 Messages 接口连接 Claude 模型，查询扣除预留后的美元余额。生成按量计费。 | cooldk | 1.0.0 | 2026-12-30 |
| [**川行（Claude）**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-claude)<br>`pickleport-claude` | 用川行 Claude 分组密钥接入 Anthropic Messages。仅供成年人学习和工作使用。需充值，按量计费。 | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**川行（GPT）**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-openai)<br>`pickleport-openai` | 用川行 GPT 分组密钥接入 OpenAI Responses。仅供成年人学习和工作使用。需充值，按量计费。 | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**UnderSky**](https://github.com/underskyapp/ccr-provider-undersky/tree/a0f30cb210678bce5ce13632155aed1d8fb5da34)<br>`undersky` | UnderSky API 中转：一把 Key 调用 Gemini 4、DeepSeek V4.1 / Pro、Claude、GPT-6.2 等模型，Anthropic Messages 兼容，按量计费 | underskyapp | 1.0.0 | 2026-12-19 |

## 计价 (2)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**Kunavo 消息接口计价**](https://github.com/cooldk/kunavo-examples/tree/77fe57e376d8cd7161da40d8341d54c6325249f8/cc-router-rates)<br>`kunavo-message-rates` | 仅供 Kunavo 消息接口插件估算 14 个 Claude 型号的美元费用。2027-01-01 公开价格。未含分档计费的 Haiku 5.5。 | cooldk | 1.0.0 | 2027-01-02 |
| [**全球模型价格表（USD）**](https://github.com/finch-xu/cc-router-model-pricing/tree/ba74a47c980d374ac0be32a217382b0772eb88c6)<br>`model-pricing` | 基于 models.dev（辅以 OpenRouter 与 LiteLLM 补齐）生成的全量 USD 计价表，覆盖主流海内外厂商与常见中转模型，含缓存读写价格。最近同步：2026-11-22。 | finch-xu | 1.0.0 | 2026-11-22 |

## 规则 (2)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**隐私与密钥脱敏**](https://github.com/finch-xu/cc-router-data-masking/tree/e3d5042fd06dcf184be8a083f2facff7ee86f070)<br>`data-masking` | 请求发往上游模型前自动脱敏 API 密钥、云厂商凭据、私钥、JWT/Bearer Token、数据库连接密码，并支持按需开启邮箱、手机号、身份证、银行卡与内网 IP 脱敏。 | finch-xu | 1.0.0 | 2026-11-22 |
| [**杂活走便宜模型**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/rules-side-tasks)<br>`rules-side-tasks` | 规则插件的写法示范：把标题生成、对话压缩、安全检查、网页摘要这类杂活改道到你选的虚拟模型；可选地在发出前屏蔽常见的 API Key。 | cc-router | 1.0.0 | 2026-11-22 |

## 通知 (7)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**Bark 推送**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-bark)<br>`notifier-bark` | 通过 Bark 将 cc-router 告警推送到 iPhone / iPad。 | cc-router | 1.0.0 | 2026-11-22 |
| [**钉钉机器人**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-dingtalk)<br>`notifier-dingtalk` | 通过钉钉群自定义机器人接收 cc-router 告警。 | cc-router | 1.0.0 | 2026-11-22 |
| [**飞书机器人**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-feishu)<br>`notifier-feishu` | 通过飞书自定义群机器人 Webhook 接收 cc-router 状态通知。 | cc-router | 1.0.0 | 2026-11-22 |
| [**ntfy 推送**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-ntfy)<br>`notifier-ntfy` | 通过 ntfy.sh 或自建 ntfy 服务器接收 cc-router 异常与每日汇总推送。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Server 酱**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-serverchan)<br>`notifier-serverchan` | 通过 Server 酱将订阅失效、限额与每日汇总推送到微信。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Slack Webhook**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-slack)<br>`notifier-slack` | 通过 Slack Incoming Webhook 将 cc-router 状态发到指定频道。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Telegram 机器人**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-telegram)<br>`notifier-telegram` | 通过 Telegram Bot API 发送 cc-router 告警与每日汇总。 | cc-router | 1.0.0 | 2026-11-22 |

## 联网搜索 (3)

| 插件 | 简介 | 作者 | 版本 | 更新于 |
|---|---|---|---|---|
| [**DeepSeek 联网搜索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-deepseek)<br>`search-deepseek` | 让不支持联网搜索的模型也能搜索：接管 Claude Code 的联网搜索请求，用你的 DeepSeek 订阅完成。默认调用 DeepSeek 搜索 API（每 1000 次约 0.75 美元，不消耗模型 token），也可以切换成由 DeepSeek 模型在服务端搜索。 | cc-router | 1.0.0 | 2026-11-29 |
| [**Kimi 联网搜索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-kimi)<br>`search-kimi` | 让不支持联网搜索的模型也能搜索：接管 Claude Code 的联网搜索请求，用你的 Kimi（月之暗面开放平台）订阅调用 Kimi 搜索 API 完成，不消耗模型 token。Kimi Coding 套餐的订阅不能用于搜索 API。 | cc-router | 1.0.0 | 2026-11-29 |
| [**自选模型联网搜索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-model)<br>`search-model` | 接管 Claude Code 的联网搜索请求，统一交给你选的一个订阅和模型，由它在服务端搜索。适合主力模型不支持联网搜索、但另有支持的订阅（如 Anthropic 官方、DeepSeek）的情况。 | cc-router | 1.0.0 | 2026-11-29 |

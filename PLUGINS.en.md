<!-- 本文件由 CI (scripts/check.mjs --write) 根据 index.json 自动生成, 请勿手改 -->
# Plugin list

[中文](PLUGINS.md) · [English](PLUGINS.en.md) · [日本語](PLUGINS.ja.md)

21 plugins so far, all installable from the **Plugins** page in cc-router. To make your own, see the [README](README.en.md).

## UI themes (1)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Sunbathing Sparrow**](https://github.com/finch-xu/cc-router/tree/aa9c901af88334183a32825048d99bbef12d884e/examples/plugins/sparrow-sun)<br>`sparrow-sun` · [screenshots](media/sparrow-sun/shot-1.png) | Plugin version of the built-in Sparrow theme, showing how to write a theme.json. | cc-router | 1.0.0 | 2026-11-22 |

## Receipt themes (1)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Sparrow Bakery**](https://github.com/finch-xu/cc-router/tree/45fae26d8c95ffb1267b4a6703fea71312e78179/examples/plugins/receipt-sparrow-bakery)<br>`receipt-sparrow-bakery` · [screenshots](media/receipt-sparrow-bakery/shot-1.png) | Fresh tokens, baked daily. Shows how to write a receipt plugin: loops, conditions, QR code, logo and built-in fonts. | cc-router | 1.0.2 | 2026-11-22 |

## Providers (5)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Vooqi API**](https://github.com/feng2026-3/cc-router-provider-vooqi/tree/64b7299485ebbf018c2c8835d529ae6306560438)<br>`vooqi` | Connects to the Claude group through Vooqi API's native Anthropic Messages endpoint. | feng2026-3 | 1.0.0 | 2027-01-01 |
| [**Kunavo Messages**](https://github.com/cooldk/kunavo-examples/tree/c4b11149435cb2a26f7d00b9379c2a2929ff18d3/cc-router-kunavo)<br>`kunavo-messages` | Use Claude models through the native Messages endpoint and read available USD after holds. Generation is metered. | cooldk | 1.0.0 | 2026-12-30 |
| [**PicklePort (Claude)**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-claude)<br>`pickleport-claude` | Use a PicklePort Claude group key for Anthropic Messages. For adults using the service for study or work. Prepaid, usage-based billing. | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**PicklePort (GPT)**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-openai)<br>`pickleport-openai` | Use a PicklePort GPT group key for OpenAI Responses. For adults using the service for study or work. Prepaid, usage-based billing. | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**UnderSky**](https://github.com/underskyapp/ccr-provider-undersky/tree/a0f30cb210678bce5ce13632155aed1d8fb5da34)<br>`undersky` | UnderSky API relay: one key for Gemini 4, DeepSeek V4.1 / Pro, Claude, GPT-6.2 and more over the Anthropic Messages API, pay as you go | underskyapp | 1.0.0 | 2026-12-19 |

## Pricing (2)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Kunavo Messages rates**](https://github.com/cooldk/kunavo-examples/tree/77fe57e376d8cd7161da40d8341d54c6325249f8/cc-router-rates)<br>`kunavo-message-rates` | USD estimates for 14 Claude IDs on Kunavo Messages only. Public rates on 2027-01-01. Excludes tiered Haiku 5.5. | cooldk | 1.0.0 | 2027-01-02 |
| [**Global Model Pricing (USD)**](https://github.com/finch-xu/cc-router-model-pricing/tree/ba74a47c980d374ac0be32a217382b0772eb88c6)<br>`model-pricing` | Comprehensive USD pricing table generated from models.dev (supplemented by OpenRouter and LiteLLM), covering major global & China providers plus wildcard fallbacks with cache read/write rates. Last synced: 2026-11-22. | finch-xu | 1.0.0 | 2026-11-22 |

## Rules (2)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Data Masking & Secret Redaction**](https://github.com/finch-xu/cc-router-data-masking/tree/e3d5042fd06dcf184be8a083f2facff7ee86f070)<br>`data-masking` | Automatically redacts API keys, cloud credentials, private keys, JWT/Bearer tokens, and database URI passwords before requests leave your machine, with optional toggles for PII and private IPs. | finch-xu | 1.0.0 | 2026-11-22 |
| [**Side tasks on a cheap model**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/rules-side-tasks)<br>`rules-side-tasks` | Shows how to write a rules plugin: send side tasks (titles, compaction, safety checks, web summaries) to a virtual model of your choice, and optionally mask common API keys before requests leave your machine. | cc-router | 1.0.0 | 2026-11-22 |

## Notifiers (7)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**Bark**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-bark)<br>`notifier-bark` | Push cc-router alerts to iOS devices via Bark. | cc-router | 1.0.0 | 2026-11-22 |
| [**DingTalk Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-dingtalk)<br>`notifier-dingtalk` | Send cc-router alerts to a DingTalk custom robot. | cc-router | 1.0.0 | 2026-11-22 |
| [**Feishu Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-feishu)<br>`notifier-feishu` | Send cc-router alerts to a Feishu group webhook bot. | cc-router | 1.0.0 | 2026-11-22 |
| [**ntfy**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-ntfy)<br>`notifier-ntfy` | Send cc-router alerts and daily summaries to ntfy.sh or a self-hosted ntfy server. | cc-router | 1.0.0 | 2026-11-22 |
| [**ServerChan**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-serverchan)<br>`notifier-serverchan` | Deliver cc-router alerts to WeChat via ServerChan. | cc-router | 1.0.0 | 2026-11-22 |
| [**Slack Webhook**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-slack)<br>`notifier-slack` | Post cc-router alerts to a Slack channel via Incoming Webhook. | cc-router | 1.0.0 | 2026-11-22 |
| [**Telegram Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-telegram)<br>`notifier-telegram` | Send cc-router alerts and daily summaries via Telegram Bot API. | cc-router | 1.0.0 | 2026-11-22 |

## Web search (3)

| Plugin | Description | Author | Version | Updated |
|---|---|---|---|---|
| [**DeepSeek web search**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-deepseek)<br>`search-deepseek` | Lets models without web search search the web: takes over Claude Code's web search requests and serves them with your DeepSeek subscription. Uses the DeepSeek Search API by default (about $0.75 per 1,000 searches, no model tokens), or switch to letting a DeepSeek model search server-side. | cc-router | 1.0.0 | 2026-11-29 |
| [**Kimi web search**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-kimi)<br>`search-kimi` | Lets models without web search search the web: takes over Claude Code's web search requests and serves them through the Kimi Search API with your Kimi (Moonshot platform) subscription, without model tokens. Kimi Coding plan subscriptions cannot call the Search API. | cc-router | 1.0.0 | 2026-11-29 |
| [**Web search with a model you choose**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-model)<br>`search-model` | Takes over Claude Code's web search requests and sends them all to one subscription and model you choose, which searches server-side. Useful when your main model can't search but another subscription (such as Anthropic or DeepSeek) can. | cc-router | 1.0.0 | 2026-11-29 |

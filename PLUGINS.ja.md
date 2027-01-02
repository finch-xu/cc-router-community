<!-- 本文件由 CI (scripts/check.mjs --write) 根据 index.json 自动生成, 请勿手改 -->
# プラグイン一覧

[中文](PLUGINS.md) · [English](PLUGINS.en.md) · [日本語](PLUGINS.ja.md)

現在 21 個のプラグインがあり、どれも cc-router の「プラグイン」ページから直接インストールできます。自分で作る方法は [README](README.ja.md) をご覧ください。

## UI テーマ (1)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**日向ぼっこのスズメ**](https://github.com/finch-xu/cc-router/tree/aa9c901af88334183a32825048d99bbef12d884e/examples/plugins/sparrow-sun)<br>`sparrow-sun` · [スクリーンショット](media/sparrow-sun/shot-1.png) | 内蔵テーマ「スズメ」のプラグイン版。theme.json の書き方の見本です。 | cc-router | 1.0.0 | 2026-11-22 |

## レシートテーマ (1)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**スズメベーカリー**](https://github.com/finch-xu/cc-router/tree/45fae26d8c95ffb1267b4a6703fea71312e78179/examples/plugins/receipt-sparrow-bakery)<br>`receipt-sparrow-bakery` · [スクリーンショット](media/receipt-sparrow-bakery/shot-1.png) | 毎日焼きたてのトークン。レシートプラグインの書き方の見本：ループ・条件・QR コード・ロゴ・内蔵フォント。 | cc-router | 1.0.2 | 2026-11-22 |

## プロバイダー (5)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**Vooqi API**](https://github.com/feng2026-3/cc-router-provider-vooqi/tree/64b7299485ebbf018c2c8835d529ae6306560438)<br>`vooqi` | Vooqi API のネイティブ Anthropic Messages エンドポイントで Claude グループに接続します。 | feng2026-3 | 1.0.0 | 2027-01-01 |
| [**Kunavo Messages**](https://github.com/cooldk/kunavo-examples/tree/c4b11149435cb2a26f7d00b9379c2a2929ff18d3/cc-router-kunavo)<br>`kunavo-messages` | Messages API で Claude モデルを利用し、保留分を引いた利用可能残高を米ドルで確認します。生成は従量課金です。 | cooldk | 1.0.0 | 2026-12-30 |
| [**PicklePort (Claude)**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-claude)<br>`pickleport-claude` | Use a PicklePort Claude group key for Anthropic Messages. For adults using the service for study or work. Prepaid, usage-based billing. | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**PicklePort (GPT)**](https://github.com/Bitcoinnewbee/pickleport-cc-router/tree/f8dd207e19ce129fa8672fd4fb8a535e2ad952eb/pickleport-openai)<br>`pickleport-openai` | Use a PicklePort GPT group key for OpenAI Responses. For adults using the service for study or work. Prepaid, usage-based billing. | 川行 PicklePort | 0.1.0 | 2026-12-25 |
| [**UnderSky**](https://github.com/underskyapp/ccr-provider-undersky/tree/a0f30cb210678bce5ce13632155aed1d8fb5da34)<br>`undersky` | UnderSky API relay: one key for Gemini 4, DeepSeek V4.1 / Pro, Claude, GPT-6.2 and more over the Anthropic Messages API, pay as you go | underskyapp | 1.0.0 | 2026-12-19 |

## 料金表 (2)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**Kunavo Messages 料金表**](https://github.com/cooldk/kunavo-examples/tree/77fe57e376d8cd7161da40d8341d54c6325249f8/cc-router-rates)<br>`kunavo-message-rates` | Kunavo Messages 専用。2027-01-01 の公開単価で Claude 14 モデルの料金を米ドルで試算します。段階料金の Haiku 5.5 は対象外です。 | cooldk | 1.0.0 | 2027-01-02 |
| [**グローバルモデル料金表（USD）**](https://github.com/finch-xu/cc-router-model-pricing/tree/ba74a47c980d374ac0be32a217382b0772eb88c6)<br>`model-pricing` | models.dev（OpenRouter・LiteLLM で補完）から生成した包括的な USD 料金表。主要プロバイダとキャッシュ読込・書込料金に対応。最終同期：2026-11-22。 | finch-xu | 1.0.0 | 2026-11-22 |

## ルール (2)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**プライバシー・機密情報マスキング**](https://github.com/finch-xu/cc-router-data-masking/tree/e3d5042fd06dcf184be8a083f2facff7ee86f070)<br>`data-masking` | リクエスト送信前に API キー、クラウド認証情報、秘密鍵、JWT/Bearer トークン、DB パスワードを自動マスク。個人情報やプライベート IP の保護も個別にオン・オフできます。 | finch-xu | 1.0.0 | 2026-11-22 |
| [**雑用は安いモデルへ**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/rules-side-tasks)<br>`rules-side-tasks` | ルールプラグインの書き方の見本：タイトル生成・会話の圧縮・安全チェック・Web 要約などの雑用を選んだ仮想モデルへ回し、必要なら送信前によくある API キーを伏せ字にします。 | cc-router | 1.0.0 | 2026-11-22 |

## 通知 (7)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**Bark 通知**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-bark)<br>`notifier-bark` | Bark 経由で iOS デバイスに cc-router のアラートを送信します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**DingTalk Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-dingtalk)<br>`notifier-dingtalk` | DingTalk のカスタムボットに cc-router のアラートを送信します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Feishu Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-feishu)<br>`notifier-feishu` | Feishu グループのカスタム Webhook ボットに cc-router の通知を送信します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**ntfy 通知**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-ntfy)<br>`notifier-ntfy` | ntfy.sh またはセルフホストの ntfy サーバーに cc-router のアラートや日次サマリーを送信します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**ServerChan**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-serverchan)<br>`notifier-serverchan` | ServerChan 経由で cc-router の通知を配信します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Slack Webhook**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-slack)<br>`notifier-slack` | Slack Incoming Webhook でチャンネルに cc-router のアラートを投稿します。 | cc-router | 1.0.0 | 2026-11-22 |
| [**Telegram Bot**](https://github.com/finch-xu/cc-router/tree/44f8c4dd20884a5a695809ad380418cee1f6006d/examples/plugins/notifier-telegram)<br>`notifier-telegram` | Telegram Bot API で cc-router のアラートや日次サマリーを送信します。 | cc-router | 1.0.0 | 2026-11-22 |

## Web 検索 (3)

| プラグイン | 説明 | 作者 | バージョン | 更新日 |
|---|---|---|---|---|
| [**DeepSeek Web 検索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-deepseek)<br>`search-deepseek` | Web 検索に対応していないモデルでも検索できるようにします。Claude Code の Web 検索リクエストを引き受け、DeepSeek サブスクリプションで処理します。既定では DeepSeek 検索 API（1,000 回あたり約 0.75 ドル、モデルのトークンは消費しません）を使い、DeepSeek モデルによるサーバー側検索にも切り替えられます。 | cc-router | 1.0.0 | 2026-11-29 |
| [**Kimi Web 検索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-kimi)<br>`search-kimi` | Web 検索に対応していないモデルでも検索できるようにします。Claude Code の Web 検索リクエストを引き受け、Kimi（Moonshot プラットフォーム）サブスクリプションで Kimi 検索 API を呼び出して処理します。モデルのトークンは消費しません。Kimi Coding プランのサブスクリプションは検索 API に使えません。 | cc-router | 1.0.0 | 2026-11-29 |
| [**選んだモデルで Web 検索**](https://github.com/finch-xu/cc-router/tree/7e0351f9f84bdecfb47f64c96eaf0ec4612a9186/examples/plugins/search-model)<br>`search-model` | Claude Code の Web 検索リクエストを引き受け、選んだ 1 つのサブスクリプションとモデルにまとめて送り、サーバー側で検索させます。メインのモデルは検索できないが、別に対応したサブスクリプション（Anthropic 公式や DeepSeek など）がある場合に便利です。 | cc-router | 1.0.0 | 2026-11-29 |

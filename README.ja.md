[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · **日本語** · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

# マルチエージェント時代は、Bandy ひとつで。

**ローカルで動作。ログイン不要で、ずっと無料。ご利用中の AI サブスクリプションをそのまま使え、手数料もかかりません。**

**[▶ デモを見る（1 分 46 秒・日本語字幕）](https://www.bandyagents.com/demo/ja.html)**<br>
[公式サイト](https://www.bandyagents.com/?lang=ja-JP) · [ベータ版をダウンロード](#利用を始めるには) · [質問](https://github.com/BandyAgents/bandy/discussions) · [不具合報告](https://github.com/BandyAgents/bandy/issues/new/choose)

Bandy は、Codex、Claude Code、Antigravity など 20 種類以上の AI コーディングツールを、プロジェクトごとのチャットで使えるデスクトップアプリです。レビューと修正を分担させたり、同じタスクを別々に依頼して仕上がりを比べたりできます。

[対応する 20 種類以上のツールを見る](https://www.bandyagents.com/?lang=ja-JP#agents)

<br>

## 機能紹介

### 01 プロジェクトの取り込み

<img align="right" src="./assets/chapter-import.png" width="120" alt="ローカルプロジェクトごとに専用グループを作成" />

**すべてのローカルプロジェクトにワンクリックで専用グループを作成**

Bandy は、対応するコーディングツールのローカルセッション履歴からプロジェクトを探し、取り込めるものをすべて選択します。「選択したプロジェクトをインポート」をクリックすると、プロジェクトごとにグループが作成されます。

グループごとにメンバーを選び、タスクごとにスレッドを分けられます。ローカルのフォルダから直接プロジェクトを開くこともできます。

### 02 レビュー修正ループ

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity の指摘に沿って Codex が修正し、再びレビューに回す" />

**修正が終わったら自動で再レビュー**

100 円の注文にクーポンを使ったら、なぜか支払額が 110 円に。Antigravity に読み取り専用のレビューを、Codex に修正を依頼します。2 つのエージェントが**隔離された同じ Git worktree** で作業します。

Antigravity が割引率に下限がないことを指摘し、Codex が下限を 0% に設定して回帰テストを追加します。8 件のテストが通ると、Bandy が Antigravity に再レビューを依頼します。最後に差分を確認してマージすると、支払額は 100 円に戻りました。

### 03 並列比較

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="同じ依頼を別々の作業ツリーで実行" />

**1 つの依頼で 2 つの案を比較**

同じメッセージで `@Codex` と `@Antigravity` をメンションします。それぞれが**別々の Git worktree** を使うので、同じファイルを同時に編集できます。

今回の例では、どちらも自分で追加したテストには合格しました。ところが 100 円の注文に −10% の割引率を指定すると、片方は 100 円、もう片方は 110 円に。「Diff を見る」で違いを確かめ、「この案を採用」でマージできます。

### 04 行ごとのコメント

<img align="right" src="./assets/chapter-inline.png" width="120" alt="タイムアウトを 30000 ミリ秒から 10000 ミリ秒に変更する差分" />

**行番号と差分を添えて修正を依頼**

直してほしい行にコメントを書くと、Bandy がファイル名、行番号、前後の差分を添えて、実装を担当したエージェントに送ります。

たとえば、タイムアウトを 30 秒から 10 秒に変更し、クーポンの有効期限ぴったりのケースもテストに加えるよう Codex に頼めます。採用後は一時的な worktree を整理できます。変更を戻す前に、復元できるファイルと保護されるローカルの変更を確認できます。

### 05 承認と引き継ぎ

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="承認待ちの計画と引き継ぎの提案を一覧表示" />

**プロジェクトをまたいで依頼を確認**

Codex にステータスページの改修計画を依頼したら、決済プロジェクトの作業に戻れます。Mac では `⌘I`、Windows では `Ctrl+I` で承認待ちの項目へ移動できます。

「要対応」には引き継ぎの提案も届きます。Antigravity への引き継ぎを承認すると、割引率が負の場合や有効期限の境界での動作を読み取り専用で確認してもらえます。

<br>

## 利用を始めるには

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · テスト用のベータ版（Wave 5）です。** エラー画面のスクリーンショットやデザイン案をチャットに貼り付けて、画像対応の AI に送信できます。1 件につき最大 5 枚まで添付でき、送信前にプレビュー、送信後に拡大表示ができます。長い回答の表示とレビューの流れも改善しました。画面表示は 10 言語に対応しています。Apple シリコン版と Intel 版はどちらも Developer ID で署名し、Apple の公証を受けています。Windows 版の EXE は未署名のため、SmartScreen の警告が表示される場合があります。独立した環境でテストしてください。OS によるブロック、ハッシュ値の不一致、配布元への疑問がある場合は、インストールを中止してください。

| 環境 | ダウンロード | 確認した範囲 |
| --- | --- | --- |
| macOS 13 以降 · Apple シリコン | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | 署名・Apple 公証済み。Apple シリコン搭載 Mac で起動、バージョン、Wave 5、ローカルの画像メッセージを確認 |
| macOS 13 以降 · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | 署名・Apple 公証済み。アーキテクチャ、パッケージの内容、公証チケット、Gatekeeper を検証。Intel Mac での実行は未確認 |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | 未署名。展開して x64 の実行ファイルとネイティブモジュールを検証。Windows 実機でのインストールと起動は未確認 |

インストール前に、ファイルの SHA-256 を [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt) の同名ファイルの値と照合してください。[確認手順](https://www.bandyagents.com/?lang=ja-JP#checksums) · [v0.3.0-beta.1 リリースノート](./release-notes/v0.3.0-beta.1.md)

インストール後、使いたいツールの認証を済ませて、Bandy の「新規プロジェクトグループ」を選びます。ここでは Codex と Antigravity を例にしましたが、普段お使いのツールを組み合わせられます。**設定 → 言語** で 10 言語から選択できます。システムの言語に合わせることもできます。

<br>

## 7つの Q&A でわかる Bandy

Bandy は端末上で動作します。クラウドモデルの利用にはインターネット接続が必要で、料金は各サービスの契約に従います。

### 1. Bandy とは何ですか？

プロジェクトごとに複数の AI を同じチャットで使えるデスクトップアプリです。Codex、Claude Code、Antigravity など 20 種類以上のツールに対応し、実装とレビューを別々の AI に任せられます。

### 2. 既存のプロジェクトは設定し直す必要がありますか？

通常はそのまま使えます。普段使っているツールの認証を済ませてから Bandy を開き、端末のセッション履歴からプロジェクトを選ぶと、まとめてグループを作成できます。履歴にない場合はフォルダを直接選べます。

### 3. ターミナルを複数開くのと何が違いますか？

レビューの指摘を別のターミナルに貼り付ける手間が省けます。「レビュー修正ループ」では、Antigravity が指摘した箇所を Codex が直すと、Bandy が自動で Antigravity に再レビューを依頼します。両方に同じタスクを頼み、採用する案を選ぶこともできます。

### 4. AI の変更で不具合が出たら元に戻せますか？

Git のチェックポイントがあるタスクでは、ロールバックのプレビューで、復元できるファイルと保護されるローカルの変更を確認してから、元に戻すかどうかを決められます。

編集を許可する前に、読み取り専用でのレビューや作業計画を依頼できます。操作ごとの承認に対応するツールでは、初期設定は**高自律**です。厳格レビュー、バランス、全自動にも切り替えられます。その他のツールではバランスが適用され、各ツールの承認設定に従います。

### 5. 承認待ちの依頼をまとめて確認できますか？

「要対応」で、全プロジェクトの承認依頼と引き継ぎの提案を一覧できます。Mac では `⌘I`、Windows では `Ctrl+I` で承認待ちの項目に移動できます。

### 6. Bandy への登録や追加料金は必要ですか？

Bandy は登録やログインが不要で、ずっと無料です。手数料もかかりません。お使いの AI サブスクリプションや API キーをそのまま利用できます。各ツールへのログインが必要な場合があり、料金と利用上限は各サービスの契約に従います。

### 7. コードや API キーは端末の外に送信されますか？

クラウドモデルを使う場合、AI ツールがプロンプトや添付画像、関連するコードをサービス提供元に送信することがあります。API キーを使う場合は、設定した接続先での認証にそのキーが使われます。

Bandy はプロジェクトとタスクを端末上で管理します。チャット履歴とタスクの結果はローカルの SQLite データベースに、プロジェクト用のファイルは `.agent-hub/` に保存します。

<br>

## 今後の予定

| 段階 | 予定機能 | 利用シーン |
| :---: | --- | --- |
| W4 *(公開済み · v0.2)* | **円卓会議・利用枠と自動切替** | 複数 AI で読み取り専用の議論を行い、残り利用枠の一覧確認や 429 レート制限時の自動切替に対応。 |
| W5 *(公開済み · v0.3)* | **画像の添付とレビューの改善** | 貼り付け、ドラッグ＆ドロップ、ファイル選択で、メッセージごとに最大 5 枚の画像を添付できます。対応する AI はレビューや修正の際にも元の画像を参照できます。長い回答も読みやすくなりました。 |
| W6 | **共有メモリとバックグラウンド監視** | プロジェクトの決定事項を保存して次の担当に自動共有。任意のバックグラウンド下書き受信箱も追加。 |
| W7 | **プレビューと承認** | 画面上の要素を選んで修正を依頼。飛書、DingTalk、Slack、Telegram で通知を受け取り、承認できます。 |
| W8 | **CLI と MCP** | ターミナルや MCP クライアントでメモリ検索、差分確認、タスクの引き継ぎができます。 |
| W9 | **スマホ連携** | QR コードで接続し、外出先で実行状況の確認、操作の承認、タスクの依頼ができます。 |
| W10 | **SSH と Linux 版** | SSH でリモート開発機に作業を依頼し、手元で差分を確認できます。Linux 版も提供予定です。 |

W4 と W5 は公開済みです。今後の機能と公開時期は [GitHub Releases](https://github.com/BandyAgents/bandy/releases) でお知らせします。

<br>

Bandy は **BandyAgents** が開発・保守しています（GitHub: [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · X: [@BandyAgents](https://x.com/BandyAgents)）。Bandy のデスクトップアプリは、お使いの端末で個人のプロジェクトにも業務にも無料でご利用いただけます。外部 AI サービスの料金や利用上限は、各社の規定に従います。

[不具合の報告・対応ツールのリクエスト](https://github.com/BandyAgents/bandy/issues/new/choose) · [使い方の相談](https://github.com/BandyAgents/bandy/discussions) · [セキュリティ上の問題を非公開で報告](./SECURITY.md) · [アイコンの出典とライセンス](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · **日本語** · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Português (Brasil)](./README.pt-BR.md) · [Русский](./README.ru.md)

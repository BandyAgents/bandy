[简体中文](./README.md) · [English](./README.en.md) · **日本語**

# マルチエージェント時代は、Bandy ひとつで。

**ローカルで動作。ログイン不要で、ずっと無料。ご利用中の AI サブスクリプションをそのまま使え、手数料もかかりません。**

[公式サイト](https://bandyagents.github.io/bandy/) · [配布状況](#利用を始めるには) · [質問](https://github.com/BandyAgents/bandy/discussions) · [不具合報告](https://github.com/BandyAgents/bandy/issues/new/choose)

![Bandy は Codex、Claude Code、Antigravity、Qwen Code、Kimi Code など 20 種類以上の AI コーディングツールに対応](./assets/agents-ja.jpg)

Bandy は、Codex、Claude Code、Antigravity など 20 種類以上の AI コーディングツールを、プロジェクトごとのチャットで使えるデスクトップアプリです。レビューと修正を分担させたり、同じタスクを別々に依頼して仕上がりを比べたりできます。

## 01 プロジェクトの取り込み

<img align="right" src="./assets/chapter-import.png" width="120" alt="3 つのプロジェクトフォルダからグループを作成" />

**3 つのプロジェクトをまとめて登録**

対応するコーディングツールのローカルセッション履歴からプロジェクトを探せます。決済 API、ステータスページ、コマンドラインツールを選ぶと、ワンクリックで 3 つのグループができます。

グループごとにメンバーを選び、タスクごとにスレッドを分けられます。ローカルのフォルダから直接プロジェクトを開くこともできます。

## 02 レビュー修正ループ

<img align="right" src="./assets/chapter-review.png" width="120" alt="Antigravity の指摘に沿って Codex が修正し、再びレビューに回す" />

**修正が終わったら自動で再レビュー**

100 円の注文にクーポンを使ったら、なぜか支払額が 110 円に。Antigravity に読み取り専用のレビューを、Codex に修正を依頼します。2 つのエージェントが**隔離された同じ Git worktree** で作業します。

Antigravity が割引率に下限がないことを指摘し、Codex が下限を 0% に設定して回帰テストを追加します。8 件のテストが通ると、Bandy が Antigravity に再レビューを依頼します。最後に差分を確認してマージすると、支払額は 100 円に戻りました。

## 03 並列比較

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="同じ依頼を別々の作業ツリーで実行" />

**1 つの依頼で 2 つの案を比較**

同じメッセージで `@Codex` と `@Antigravity` をメンションします。それぞれが**別々の Git worktree** を使うので、同じファイルを同時に編集できます。

今回の例では、どちらも自分で追加したテストには合格しました。ところが 100 円の注文に −10% の割引率を指定すると、片方は 100 円、もう片方は 110 円に。「Diff を見る」で違いを確かめ、「この案を採用」でマージできます。

<details>
<summary>並列比較の画面を見る</summary>

![日本語画面に 2 つの実装のブランチ、変更ファイル、「Diff を見る」「この案を採用」が並んでいる](./assets/bandy-ja.png)

</details>

## 04 行ごとのコメント

<img align="right" src="./assets/chapter-inline.png" width="120" alt="タイムアウトを 30000 ミリ秒から 10000 ミリ秒に変更する差分" />

**行番号と差分を添えて修正を依頼**

直してほしい行にコメントを書くと、Bandy がファイル名、行番号、前後の差分を添えて、実装を担当したエージェントに送ります。

たとえば、タイムアウトを 30 秒から 10 秒に変更し、クーポンの有効期限ぴったりのケースもテストに加えるよう Codex に頼めます。採用後は一時的な worktree を整理できます。変更を戻す前に、復元できるファイルと保護されるローカルの変更を確認できます。

## 05 承認と引き継ぎ

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="承認待ちの計画と引き継ぎの提案を一覧表示" />

**プロジェクトをまたいで依頼を確認**

Codex にステータスページの改修計画を依頼したら、決済プロジェクトの作業に戻れます。Mac では `⌘I`、Windows では `Ctrl+I` で承認待ちの項目へ移動できます。

「要対応」には引き継ぎの提案も届きます。Antigravity への引き継ぎを承認すると、割引率が負の場合や有効期限の境界での動作を読み取り専用で確認してもらえます。

## 利用を始めるには

初回ベータ版 `v0.1.0-beta.1` は準備中です。**インストーラーはまだ公開していません。** macOS 13 以降（Apple シリコン、Intel）と Windows x64 に対応予定です。公開後は [GitHub Releases](https://github.com/BandyAgents/bandy/releases) からインストーラーとチェックサムを入手できます。

インストール後、使いたいツールの認証を済ませて、Bandy の「新規プロジェクトグループ」を選びます。ここでは Codex と Antigravity を例にしましたが、普段お使いのツールを組み合わせられます。表示言語は日本語、English、简体中文、繁體中文に対応しています。

**アカウントと料金。** Bandy のアカウントは不要です。各ツールはお使いのサブスクリプションや API キーを利用します。クラウドモデルでは、プロンプトやコードがサービス提供元に送信される場合があります。料金と利用上限は各サービスの契約に従います。

<details>
<summary>データの保存先と操作権限</summary>

**ローカルでの管理。** プロジェクトとタスクは手元の端末で管理します。チャット履歴とタスクの結果は SQLite に、プロジェクト用のファイルは `.agent-hub/` に保存されます。

**操作権限。** 読み取り専用のレビュー、計画の作成、プロジェクト内の編集を選べます。対話形式の承認に対応するツールでは「厳格レビュー」「バランス」「高自律」「全自動」の 4 段階から選べます。初期設定は「バランス」です。

</details>

<details>
<summary>今後の予定</summary>

利用量の確認、レート制限時のサービスの切り替え、プロジェクト内でのメモリ共有、デザインプレビュー、チャットツール連携、CLI と MCP サーバー、スマートフォンからの操作、複数端末での共同作業、Linux 版を予定しています。提供時期は未定です。

</details>

[不具合の報告・対応ツールのリクエスト](https://github.com/BandyAgents/bandy/issues/new/choose) · [使い方の相談](https://github.com/BandyAgents/bandy/discussions) · [セキュリティ上の問題を非公開で報告](./SECURITY.md) · [アイコンの出典とライセンス](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [English](./README.en.md)

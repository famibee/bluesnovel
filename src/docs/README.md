# 開発者向けドキュメント

- **[TODO.md](TODO.md)** … これからやる行動項目だけ。まずここを見る
- 以下は設計判断の根拠・調査結果・実測値・凍結理由の置き場
  （2026-08-27 に `todo.md` から分離。本家 sn_extension の `src/docs/` に倣った構成）

| ファイル | 内容 |
|---|---|
| [input-notes.md](input-notes.md) | 入力まわり（読み込み中・待ちの間の操作、マウス・タッチ、HTMLフレーム）の意図した仕様・残した件 |
| [dev-notes.md](dev-notes.md) | 開発・検証の手順の控え（本家との実機比較・テンプレの自動操作と不具合の切り分け・`file:` 依存のパッケージビルド・E2E の書き方の注意） |
| [sn-gallery.md](sn-gallery.md) | sn_gallery を bluesnovel 駆動にする作業の経緯・完了記録 |
| [plugin-layer.md](plugin-layer.md) | プラグインレイヤ機構（`addLayCls`）の実装メモ、3D/emote/Live2D 各プラグイン |
| [filters.md](filters.md) | フィルタ22種の実装状況と保留分（`predator`/`color_tone`・`blur` 専用パラメータ・`noise`） |
| [text-rendering.md](text-rendering.md) | テキスト描画（ルビ行間・縦書き回転・禁則・`ch_in_style`/`ch_out_style`） |
| [tag-notes.md](tag-notes.md) | タグ／変数単位の凍結・保留・決着判断（`link`・`tsy render`・`max_row`・`canskip`・`trans glsl`・本家でも効いていない属性） |
| [ANIMATION_RESEARCH.md](ANIMATION_RESEARCH.md) | `[tsy]` の動きバリエーション検討（§1-5）と、`[trans glsl=]`／`[add_fx]` 一族（立ち絵・背景シェーダ。§6-7）の設計・GLSL 契約・実装記録 |
| [backpage-perf.md](backpage-perf.md) | `[trans]` 後の不可視 back ページで動き続けるもの（プラグイン rAF・無限 `[tsy]`・動画・CSS シート）の調査と修正優先順。`[add_fx]` は対応済み。図解は [backpage-perf.html](backpage-perf.html)（ブラウザで開く） |
| [deferred-infra.md](deferred-infra.md) | 着手保留の基盤（デザインモード・ESLint・moveable・フレーム幅） |
| [refactor-candidates.md](refactor-candidates.md) | `/simplify` 分家全体スイープ（2026-09-03）で挙がった構造リファクタ案の控え（待ち合わせ機構の統一・属性キー台帳化・レイヤの memo 化ほか）。即着手しないもの |
| [system-ui-research.md](system-ui-research.md) | 商業エロゲ/ノベルゲのシステムUI標準機能（ボイスカット・便利セーブ・バックログのジャンプ/小窓プレビュー・非アクティブ時ホイール進行ほか）の分家テンプレ実装検討・難易度評価・ロードマップ |
| [kag3-migration.md](kag3-migration.md) | KAG3(吉里吉里2)製の既存ノベルゲームを分家テンプレへ載せ替える知見（タグ対応表・字句差・立ち絵差分 `dic_face`→`[add_face]`・素材パイプライン・Flash→mp4） |

⚠️ 決着・凍結した判断のうち対応コードがあるものは、そのソースのコメントへ書いてある
（重複回避）。ここにあるのは対応コードが無い判断・未着手の宿題・再検討を避けるための実測値。

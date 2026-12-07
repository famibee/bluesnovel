# TODO 優先順位順

> 済んだことは git 履歴が正本（`../../CHANGELOG.md` は release-please が生成するリリースノート）。
> 開発・検証の手順の控えは **[dev-notes.md](dev-notes.md)**。
> ここは**これからやること**だけを持つ（＝いずれ空になるのが正しい）。
> 設計判断の経緯・調査結果・実測値・凍結理由は **[開発者向けドキュメント](README.md)** へ
> 分離済み（sn_extension の `src/docs/` 構成に倣った）。

## 進め方

対象は本家サンプル `tmp_esm_uc/doc/prj/`、実テンプレ `tmp_blues/doc/prj/`。
タグ仕様は <https://famibee.github.io/skynovel_esm/tag.html>（全タグ一覧は
`skynovel_esm/src/sn/Grammar.ts` の `T_HTag`）。`fg`/`img`/`sys_menu`/`txt_lay_*`/`ask_ync` 等は
プロジェクト側マクロ、`[notice]` はプロジェクト側プラグインなので対象外、中身のタグのみ実装が要る。
機能ごとの仕様はギャラリー（<https://github.com/famibee/SKYNovel_gallery>）の `public/prj/<機能>/`。

## 新機能

分家独自の新機能・新案件はここに積む（[本家には追加しない](../../CLAUDE.md)方針のため、
新タグ・新属性も含めここが唯一の置き場）。標準タグ121種は 🟢 済み。

## 不具合・確認したい事項

### 確認したい（実機・実ブラウザ）

- [ ] `ruby.e2e.ts`「[link url=…]はジャンプせずURLを開く」が、Winの全体実行3回のうち1回だけ180秒タイムアウト
      （残り2回と単独の`--repeat-each=3`は通る。macでは`--repeat-each=24 --workers=12`も全体`--workers=16`も再現せず。
      落ちた時の`mesStr`と`store.wait`は未取得。原因は未特定。再び落ちたら、その値を取る）

### 後回し（リリースを止めない）

- [ ] アプリ版の起動ログに`Error: net::ERR_FILE_NOT_FOUND`が2回出る（tmp_bluesで確認）。
      npm版0.18.1でも同じ位置で出る既存の事象で、画面・保存・再開は正常。メイン側のnetが
      存在しないファイルを取りに行っている（原因の特定はこれから。渡している`app://`のどのパスか）
- [ ] ビルド時の警告「`FocusMng.js`が未参照の疑い」。コード本体は`keyName.js`側に入っており、
      `dist/FocusMng.js`・`dist_app/FocusMng.js`（約3.7KB）は読み込まれない重複チャンク。実害なし。
      出ないようにするか、警告を許容するかを決める

## 保留

- [ ] アプリ版の`[export]`の形式：本家は`storage`フォルダをzipにした`.spd`、分家はweb版と同じ`.swpd`（JSON）。
      揃えるかは未定（迷っているので後で）
- [ ] デザインモード再開（`Stage.tsx` の `ENA_DESIGN_MODE=false`） → [deferred-infra.md](deferred-infra.md)
- [ ] ESLint 復活（TS 7.1 対応待ち）時に `eslint-plugin-import` → `-import-x` へ切替
      → [deferred-infra.md](deferred-infra.md)

- BlueSNovel 拡張機能( https://github.com/famibee/SKYNovel-vscode-extension )のLSP部分にmcpサーバー機能を追加したい。いずれはAIに接続し、マクロ定義位置などわかるようにしたい
- 「MCPサーバーをVSCode拡張そのものに埋め込む」よりも、VSCode拡張とMCPをメッセージでつなぐ（IPC / stdio / WebSocket）構成で保守しやすく

- 【ARINovelプロジェクトをBlueSNovelに移行するツール】とか？

## 凍結

詳細・理由は各ドキュメントへ。再検討はそちらの実測値を見てから。

- `max_row` / `sys:sn.tagCh.canskip`（本家自体が死んだ属性） → [tag-notes.md](tag-notes.md)
- `[tsy] arrive`（常に `true` 相当固定） → [tag-notes.md](tag-notes.md)
- `[quake]` の `delay`/`repeat`/`ease`/`yoyo` → [tag-notes.md](tag-notes.md)
- ルビ付き行の行間不揃い（行頭ルビのみ残存） → [text-rendering.md](text-rendering.md)
- 縦書きで `〈`/`〉` だけ90°回転しない（Chromium + Hiragino バグ） → [text-rendering.md](text-rendering.md)
- sn_gallery の emote_layer プラグイン → [plugin-layer.md](plugin-layer.md)
- フレーム内幅 960 vs 1024（不具合ではない） → [deferred-infra.md](deferred-infra.md)
- 文字レイヤ枠画像（`[lay b_pic=…]`）のアニメpngシート再生（非サポート確定）
  → [ANIMATION_RESEARCH.md](ANIMATION_RESEARCH.md) §7「fx でないもの」
- `ScriptMng.#resolveSPages()` の一般化 → [refactor-candidates.md](refactor-candidates.md) Altitude 節
- フィルタ `color_tone` の色味差（pixi の非線形補正を feColorMatrix で再現できない）
  → [filters.md](filters.md)
- `[add_filter] blur` の `repeat_edge_pixels`（`[add_fx fx=blur]` とは別件） → [filters.md](filters.md)

# TODO 優先順位順

> 済んだことは `../../CHANGELOG.md`（作業ごとの経緯・判断つき）。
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

### 不具合（コードを読んで見つけた。未修正・再現は未確認）

- [ ] しおりの読込で`[tsy_frame]`のトゥイーンが止まらない
- [ ] `FxImg`：`runFx`の画像読み込み中に`aFx`・`active`が変わると、`handle`未設定の`update()`が
      空振りし、古い`aFx`のまま固まる（`GrpLayer.tsx`。ハンドル確定直後に1回`update()`すれば足りる）
- [ ] `isTyping`が全`TxtLayer`（表裏・複数レイヤ）で共有の1つで、裏ページの本文更新が表の文字送り中に
      `false`を書きうる（クリックが瞬時表示でなく進行になる）
- [ ] `[button]`のfit倍率：最初に測れた時点で`ResizeObserver`を外すので、後から読み込まれたWebフォントで
      文字幅が変わっても倍率が更新されない（`BtnLayer.tsx`）
- [ ] ホバー中のボタン・`[link]`が`[er]`等で消えると、ツールチップが残る（`Hint.ts`は
      マウス離れ・フォーカス外れ・クリックでしか消さない）
- [ ] フェード中の`[volume]`は、フェードの音量書き込みで上書きされる
- [ ] `[button fn=…]`/`[event fn=…]`の飛び先を読み込んでいる間に、元の待ちが終わると進行しうる

### 確認したい（実機・実ブラウザ）

- [ ] Safari（WebKit）でMP3の前後の無音が切り詰められるか（`Mp3Gapless`は長さの計算を単体テストしただけ）
- [ ] Windowsで`bun run build`の型定義出力と、E2Eの初回タイムアウト延長
- [ ] アプリ版の`[update_check]`（了解前にダウンロードしない・失敗時に完了と出さない）
- [ ] ゲームパッド実機：十字キー、離し、チェックボックス・ラジオ群・select の操作
- [ ] フレーム内でキーを押したままウインドウを切り替えて、押下状態が残らないか

### レビューが浅いところ

- [ ] `ScriptEngine.ts`は通読していない（738〜998行・1250〜1285行・1485〜1560行のみ読んだ。他は未読）

## 保留

- [ ] アプリ版の`[export]`の形式：本家は`storage`フォルダをzipにした`.spd`、分家はweb版と同じ`.swpd`（JSON）。
      揃えるかは未定（迷っているので後で）
- [ ] デザインモード再開（`Stage.tsx` の `ENA_DESIGN_MODE=false`） → [deferred-infra.md](deferred-infra.md)
- [ ] ESLint 復活（TS 7.1 対応待ち）時に `eslint-plugin-import` → `-import-x` へ切替
      → [deferred-infra.md](deferred-infra.md)
- [ ] `test/e2e/app/prj_vertglyph/` フィクスチャ（`ipamjm.ttf` 46MB 非コミット）は再開時に再利用可能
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

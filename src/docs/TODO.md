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

- [ ] `isTyping`が全`TxtLayer`（表裏・複数レイヤ）で共有の1つで、各自が`true`/`false`を直接書く
      （最後に書いた者勝ち）。**単純に「どれか1つでもtrue」へ直すと既存E2Eが3件落ちる**
      （`readback.e2e`「PageDownで最新へ戻った直後…」・`page.e2e`「飛ばせない[wt]の最中に読み戻っても…」・
      `crypto.e2e`「[reload_script]を繰り返しても…」）。原因は別で、読み戻りから最新へ戻る時に表ページの
      本文が約550ms文字送りをやり直しており（`readback`のログで確認）、今は裏ページのレイヤが直後に
      `false`を書いて隠しているだけ。先に「既読ページへ戻ったとき文字送りを走らせない」を直し、
      そのうえで`isTyping`を各レイヤの集合にする

### 確認したい（実機・実ブラウザ）

- [ ] Safari実機でMP3の前後の無音が切り詰められるか（Playwright同梱のWebKitでは、44.1kHz・48kHzの合成音で
      Chromiumと長さ・波形が一致することを確認済み。Safari本体は未確認）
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

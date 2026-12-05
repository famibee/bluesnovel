# CLAUDE.md

## What this is

`@famibee/bluesnovel` — ESM TypeScript の**ノベルゲームフレームワーク**。作者の旧エンジン **SKYNovel**（コード中では **本家**、`skynovel_esm/src/…:line` の形で参照）をReactで書き直したもの。あまり使用してない機能は意図的に削減。本家に対して分家と呼ぶ。

移植時は、コメントの `本家 <file>:<line>` が仕様書。関連コードを足すときもこの記法を踏襲する。

**方針：本家（`skynovel_esm`）には新機能を追加しない。** 分家（bluesnovel）は本家の一部を写す先で
あって、機能追加は分家側だけで完結させる。本家由来ファイル・テストは無改変で持つのが原則
（[ARCHITECTURE.md](.claude/docs/ARCHITECTURE.md) 冒頭）。本家にしか無い挙動を分家へ写すために
本家を読むのは可。逆向き（分家の新タグ・新属性を本家へ逆輸入）はしない。

1 ソースツリーから **browser 版 (`dist/`)** と **Electron 版 (`dist_app/`)** を出力。どちらも
ビルド成果物ごとコミットされている。

## Commands

Bun（テスト＋ビルドドライバ）+ Vite 8 / rolldown。

```bash
bun test                                # 単体テスト
bunx tsc --noEmit --incremental false   # 型チェック（bun test では走らない）
bunx tsc --noEmit -p test/e2e           # E2E ツリーは別プロジェクト
bun run test:e2e                        # Playwright（自前で vite:5199 を起動/停止）
bun run docs                            # docs/ プレイグラウンド
```

`bun run build` / `watch` は `src/build.ts` が Vite の `build()` を 4 回呼ぶ
（`src/web.ts`→`dist/`、`src/{app,appMain,preload}.ts`→`dist_app/`）。`.d.ts` はその後
`tsc -p tsconfig.dts.json` で**`dist/` にだけ**出す（watch 時はスキップ＝`watch` だけ回していると
`.d.ts` は古いまま）。`vite-plugin-dts` は使わない（build 単位で走るので `dist_app/` にも
同じ木が出て型が2組になる／`test/**` まで公開物に混じる）。`dist_app/*.js` の型は `package.json` の
`exports` の `types` 条件で `dist/` 側を指す。lint スクリプトは無い。

**ブラウザ手動確認は `playwright-cli` スキルを使う**（playwright MCP は deny 済み。応答が全部
コンテキストに載って高い）。ストア確認は `window.__sn.store.getState()`。

**playwright 系（`playwright-cli`／自前スクリプトの `chromium.launch`／Electron の CDP 接続とも）は
ミュート起動を基本とする**。bluesnovel は Web Audio で実際に音を鳴らすため、`--mute-audio`
（＋必要なら `--autoplay-policy=no-user-gesture-required`）を必ず付ける。app 版を CDP で覗くときは
electron メインで `app.commandLine.appendSwitch('mute-audio')`（自動メモリ
`feedback-mute-playwright-audio` に経緯）。

## Architecture（概要）

**純粋なシナリオエンジンと UI の分離**が中心。だからシナリオ処理はブラウザ無しで単体テストできる。

```
SysWeb (web.ts) ─▶ SysBase.loaded ─▶ ScriptMng.load(fn)
                                          │
   'ev_next' CustomEvent on heStage ◀─────┤  (Main.tsx が listen し scrMng.go)
                                          ▼
                              ScriptEngine.step()  ── pure ──▶ T_ENGINE_ACTION[]
                                          │
                              ScriptMng.#applyAction() が store へ反映
                                          │
                                    React (Stage/…) が store から再描画
```

主要ファイルの役割・設計判断・実装済みタグ一覧・タグ属性の共通前処理・属性既定値の判定基準は
**[ARCHITECTURE.md](.claude/docs/ARCHITECTURE.md)**。

**属性ごとの詳細と実装状況は `docs/tag.html`**（変数は `docs/dev.html`。いずれも公開ドキュメントで
`bun run docs` で確認）。名前に 🟢実装済 / 🟡一部 / 🔴未実装 のマークが付いており、**タグや変数を
実装・変更したらこのマークを更新する**（「何が動くか」の唯一の情報源。おかげで `src/docs/TODO.md`
は状況一覧でなく作業計画のままでいられる）。

## 最重要の落とし穴

詳細と根拠は **[PITFALLS.md](.claude/docs/PITFALLS.md)**。ここは索引だけ:

- 「ページ」は**レイヤページ**(fore/back, `aPage`) と**テキストページ**(`[p]` 区切り, `PageLog`) の
  2 つの別物。`[page]` は名前に反して後者を操作する。
- `[trans]` は `foreIdx` を反転するだけ。store は**2 配列間でレイヤデータを動かさない**。
- `[tsy]` は `[trans]` と逆で DOM でなく **store 経由**。トゥイーン本体は `motion`（2026-08-19
  に GSAP から移行）の薄いラッパー `src/ts/Tw.ts`。動かした対象をそのまま store に渡さず、
  動いた属性だけ切り出して書き戻す。
- `[add_frame]` は意図的に**store の外**（`FrameMng` が DOM 側で所有、`srcdoc` で same-origin）。
- 重ね順は `aPage[i]` の配列順。`[lay float=/index=/dive=]` の並べ替えは**必ず両ページ同一に**。
- `ScriptEngine.step()` が読むトークンを **`trimStart()` してはいけない**（Grammar 前提が壊れる）。
- **`Stage.tsx` を静的 import してはいけない**（`lazy()` 分割が効かなくなる）。
- フィルタは CSS 直変換 9 種 + `feColorMatrix` へ流す残りの 2 系統、`multiply` 属性は無視。
- 音声は howler を積まず自前の Web Audio 層（`SndMng.ts`/`SndBuf.ts`）。**停止＝破棄**で状態機械を
  持たず、`[ws]`/`[wf]` の待ち合わせは `SndBuf` でなく `ScriptMng` が持つ。`[fadese]`/`[wf]` の既定
  バッファは `SE`（BGM には `[fadebgm]`/`[wb]`）。

## E2E テスト

`test/e2e/` 配下の書き方・制約は **[TESTING.md](.claude/docs/TESTING.md)**。単体テストとの使い分け
（ブラウザが要るものだけ e2e、それ以外は `test/*.test.ts`）が最重要。

## 規約

- コメントとコミットメッセージは**日本語**。周囲のコメント密度に合わせる（このコードベースは特に本家との相違について厚く書く）。
- git add / git commit はユーザーが行う。作業完了時は最後にコミットメッセージ案を提示。
  - 実際のcommitは実行しない。ユーザーがそのまま使うか手直しするか判断。
- **TODO は `.ts`/`.tsx` で `//TODO: ` の形で**（`//` の前に空白なし、コロンの後に 1 個）。
  - VSCode 拡張 *Todo+* がこの prefix しか拾わない。
- **`src/docs/TODO.md`** が作業計画（*Todo+* のチェックボックス形式、ほぼ優先度順）。
  設計判断の経緯・調査結果・実測値・凍結理由は `src/docs/*.md`（[索引](src/docs/README.md)）へ
  分離。sn_extension の `src/docs/` 構成に倣ったもの。
  - セッション開始時に読む。続きの作業、などがあればy/n確認してから着手。
  - **終わった項目は `src/docs/TODO.md` から消す**だけでよい（`CHANGELOG.md` への手動転記は
    しない）。リリースノートは `release-please` がコミットメッセージから自動生成する（後述）。
    作業の経緯・判断は項目を消す際のコミットメッセージに書く（本文を厚く書いてよい。
    conventionalcommits の見出し行がリリースノートに載る）。
- **属性の既定値は 1 箇所**（エンジン入口の `case` か CSS、どちらか。両方には書かない）。判定基準・
  台帳は [ARCHITECTURE.md#属性の既定値](.claude/docs/ARCHITECTURE.md#属性の既定値) と
  `test/argdef_parity.test.ts`。
- **strict TypeScript**（`tsconfig.json` 参照。`noUncheckedIndexedAccess` 等）。未使用引数は `_`前置で許可（`noUnusedLocals`/`Parameters`）。
- **serena MCP はこのプロジェクトでハングした実績がある**（タイムアウトを返しつつ処理は実行されたことも）。
  - まず軽い呼び出し（`get_current_config`）で生死を見る。
  - タイムアウト後は再実行の前に状態を確認する。
  - シンボル系ツールは `activate_project`（`bluesnovel`）が先に要る。
- **Claude Code プラグインは未導入**（`security-guidance`/`code-simplifier` を2026-08-23に検討し
  見送り済み）。ビルトイン skill の `security-review`/`simplify` と機能が重複する上、プラグイン側は
  Edit/Write・commit のたびに自動でLLM呼び出しが走る分だけコストが増えるため、必要な時に手動で
  skill を呼ぶ運用のまま。再検討する場合は上記2点の比較から。
- リリースは `release-please`（`.github/workflows/release-please.yml`+`publish.yml`、
  `release-please-config.json`、npm Trusted Publishing/OIDC。本家 `skynovel_esm` と同じ構成。
  2026-08-19 に `semantic-release` から移行）。`main` への push で release PR
  （`autorelease: pending`）が更新され、マージで `CHANGELOG.md` が自動生成・タグが打たれ、
  `publish.yml` が npm publish する。

## 参考資料

- タグ仕様の正典は本家 `../skynovel_esm/src/sn/Grammar.ts`（`T_HTag` 型）と各 `hTag.<name>`（`../skynovel_esm/src/sn/*.ts`）。
  - サンプルは [SKYNovel_gallery](https://github.com/famibee/SKYNovel_gallery)（機能別）と `../tmp_esm_uc/doc/prj/`
  （フルゲーム、本家形式）。詳細は [ARCHITECTURE.md#参考資料](.claude/docs/ARCHITECTURE.md#参考資料)。
- **`test/uc_goal.test.ts`** がプロジェクトの到達目標（フルサンプルを `main.sn`→`title.sn` の `[s]`までエンジンだけで走らせる）。兄弟チェックアウトが無ければ skip。タグを足したら走らせること。

## mac↔Windows の2環境（Syncthing）

開発機の mac と Windows 実機で、別々の Claude セッションが使う。作業ツリーは
Syncthing で同期し、`.git` は各側で別に持つ。**共通の決まりと手順はグローバルの
CLAUDE.md と skill（`win-ping`・`win-task-dispatch` など）。** 既定ブランチは `main`。

## 公開しない情報

このリポジトリは Public。非公開の指示・機器固有の情報は、git 管理外の
`src/docs/CLAUDE.private.md`（下で読み込む）、経緯の記録は `src/docs/TODO.private.md`。

@src/docs/CLAUDE.private.md

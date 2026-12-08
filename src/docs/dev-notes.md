# 開発・検証の知見

コードのコメントに置き場が無い、手順と判断の控え。

## 手元の習慣

- 依存の更新確認：`brew upgrade && bun update && bun outdated`
- Claude Code の `/compact` は、コンテキストが 80〜90% 程度で実行するのがよい
- [Claude の利用スケジュール](<../../test/Claude Schedule.svg>)

## 本家との実機比較

縦書きの改行位置を比べるスクリプトが [kinsoku_compare.sh](../../.claude/scripts/kinsoku_compare.sh)
（分家＝tmp_blues）と [kinsoku_compare_esm.sh](../../.claude/scripts/kinsoku_compare_esm.sh)
（本家＝tmp_esm_uc）。操作上の注意は各スクリプトの冒頭コメント。

- **停止点はクリック回数でなく、画面の文字列の一致で揃える。** テンプレは `[char2macro]` で本文中の
  `@`（クリック待ち）や `\`（場面転換）を割り当てているので、回数で進めると別の位置同士を比べてしまう。
  これで「存在しないズレ」を追ったことも、逆に偶然一致した1回を見て「解消した」と誤判定したこともある
- 一致・不一致は、同じ手順を複数回繰り返してから判断する

## tmp_blues の自動操作：タイトル画面は2回クリック

`theme/title.sn` の `*c2p` は、`const.sn.needClick2Play`（自動再生がブロック中）のとき全面の
オーバーレイ（`mes_c2p`）を出し、1回目のクリックを `[waitclick]` で消費する。ボタンが反応しないのは
不具合ではなく、1回目でオーバーレイを消し、2回目でボタンを押す。

## `file:` 依存のまま electron-builder が失敗する

`tmp_blues` が `@famibee/bluesnovel` を `file:../bluesnovel` で参照していると、パッケージビルドが
`unable to copy, file is symlinked outside the package` で失敗する。bun がファイル単位の
シンボリックリンクで展開し、実体がパッケージの外にあるため。エンジンや設定の不具合ではない
（公開版を入れれば起きない）。

公開前にパッケージビルドを確かめるときは、`bun pm pack` で tarball を作り、依存を一時的に
`file:<tarball の絶対パス>` へ差し替えて `bun install` する（確認後に戻す）。

## E2E シナリオ：直前のタグの副作用を `[if]` で見るとき

`[if]` の条件はエンジンの `step()` 内で評価される。直前のタグ（`[stopbgm]` 等）の副作用は
`ScriptMng` がアクションを適用してから書くので、同じ `step()` 内の `[if]` にはまだ見えない。
間に `[wait time=0]` を挟んで停止点を作る。

## 待ちマーカーのフォーカス矩形に `:focus-visible` を使わない

`FocusMng` が入力の種類（キー／マウス）を自前で見て `data-focus-ring` を立てている。
Chromium は `span` などの汎用要素ではクリックでも `:focus-visible` を真にすることがあり、
ゲームパッド由来の合成イベント（`isTrusted: false`）は入力種別の判定に入らない恐れがあるため。

## 入力の実機確認（`prj_manual`）

Shift+ホイール・スワイプ・長押し・ゲームパッドは、[prj_manual](../../test/e2e/app/prj_manual/main.sn) で
まとめて試せる。上の欄が予約・通知の実行回数、下の欄が本文（意図せず読み進めないかを見る）。

```bash
bunx vite --port 5200 --strictPort          # macのブラウザで試す
bunx vite --port 5200 --strictPort --host   # 同じLANのタッチ端末から試す
```

開くのは `http://localhost:5200/test/e2e/app/index.html?prj=manual`（タッチ端末は `localhost` を
macのIPに変える）。`--host` の間は、**git管理外の非公開ファイルを含むリポジトリの中身が、LANの他の端末からも
読める**。信用できるLANでだけ使い、確認が済んだら止める。

- 長押しの`rightclick`はタッチ端末だけ（ブラウザが長押しで出す`contextmenu`を拾う）。
  マウスの長押しでは何も起きない
- ゲームパッド：左右でフォーカス移動、上下で値の変更、A等（偶数番）が決定、B等（奇数番）が`rightclick`
- ラジオは上下で選択が移る。群への決定は、選択を変えずに通知だけする

## テンプレの `doc/prj/` は書き換えない

テンプレ（tmp_blues）で見つけた不具合を、シナリオ側（`doc/prj/` 配下）の書き換えで回避しない。
エンジン側で直す。

## テンプレで起きる不具合の切り分け

- **エンジンか画面側か**：[uc_goal.test.ts](../../test/uc_goal.test.ts) の仕掛け（fetch とフレーム
  だけ偽装してエンジンを回す）を tmp_blues へ向け、期待するアクションが出ているかを見る
- **実機のストアを読む**：vite dev が配る `dist/store.js` の URL を
  `performance.getEntriesByType('resource')` から拾って `import()` すると、動作中と同じインスタンスが
  取れる。購読して変化を並べられる。`src/` にテスト用フックを足さなくてよい

## emotion の `css` 内のコメントにバッククォートを書かない

テンプレートリテラルが途中で終わり、ビルドが失敗する。watch は失敗しても古い `dist/` が残るので、
修正が効かないように見える。

# タグ／変数単位の凍結・保留判断

対応コードが無い（または本家自体が未接続の）ものだけをここに置く。

## `[snapshot b_color=]` のCSS色名（実装済み 2026-09-15）

`[lay b_color=]`は2026-09-15、`getStK`/画像`.bin`化/`[trans]`競合による暗号化構成の不具合調査
（sn_kowloon実機）の副産物として、本家 `argChk_Color`（Canvasの`fillStyle`トリックで色名を解決）
相当の `CmnLib.parseArgColor()`（静的テーブル方式、DOM非依存）で色名対応済み（`black`等）。

`[snapshot b_color=]`は値の意味が別物（`[lay b_color=]`は`0xRRGGBB`だが、こちらは**アルファ付き
`0xAARRGGBB`**。`Snapshot.ts:65`コメント参照）なため、当初は色名非対応のまま保留していた。

調べ直すと、本家も`[lay]`/`[snapshot]`どちらのb_colorも同じ`argChk_Color()`を使っており、かつ
本家のアルファ扱いは元々「値の有無」の二値判定でしかない（`LayerMng.ts:387`
`backgroundAlpha: b_color > 0x1000000 ? 0 : 1`）：色名指定（＝24bit値）は常に不透明扱いになる。
つまり「色名はアルファ情報を持たない」という前提は、本家の実際の挙動に照らせば
「色名指定時は不透明固定でよい」と同義だった。新記法を起こさず、`CmnLib.parseArgColorSnapshot()`
（`parseArgColor()`と同じ静的テーブル方式だが、色名ヒット時だけ`0xFF000000`を補って返す）で解決。
数値表現（`0xAARRGGBB`）はこれまで通りそのまま。透過込みで使いたい場合は引き続き数値指定を使う。

## `[link]` / `[button]` の `onenter` / `onleave`（実装済み 2026-08-31）

本家（`EventMng.ts:427-442`）は `pointerover`/`pointerout` で「キー＝`key+ラベル名`」の予約イベントを
`Reading.fire` し、`resumeByJumpOrCall({call:true})` がラベルをサブルーチンコールする。`[return]` で
待ちタグへ戻る。

**専用の実行経路は新設せず、既存レールに乗せた。** `ScriptEngine.callToLabel()` /
`callToScript()`（`--idx` で戻り先＝停止タグ、`clearOnResume` 凍結）と `ScriptMng.#goSafe(viaCall)`
は元々「`[wait_tsy canskip=false]` 待ち中への割り込み」用に作られており（2026-08-21、`[button call=true]`
をトゥイーン待ち中に押せるようにした対応）、`onenter`/`onleave` はそのまま流用できた。旧メモの
「`[return]` 後そのまま次トークンへ進むバグ」はこの実装より前の記述で、もう当てはまらない。

- エンジン：`[button]` は `onenter`/`onleave` を `T_BTN_STY` へ載せる（`addBtn` アクション経由）。
  `[link]` は `#cmdTxt('link', {...args})` で元から素通ししており、`Txt.ts` の `T_LNK` で拾う。
- React：`BtnLayer` の `onMouseEnter`/`onMouseLeave`、`TxtLayer` のリンクホバーグループ
  （`hoverCnt` 0↔1 遷移）から `ScriptMng.hoverCall(label, fn)` を呼ぶ。`fn` はクリック先と共通
  （本家 `o.fn = hArg.fn`）。
- `ScriptMng.hoverCall()`：実質 `jumpToLabelAndGo(label, /*call*/true, fn)`。`tmp:sn.eventLabel`
  も本家同様セット。

**ホバーサブルーチンへの別ホバーの割り込みは「破棄」**（遅延キューにしない）。サブルーチンは
飛び先へ移れば同期で走るので、クリックを別に弾く仕組みは持たない（読み込み中の扱いは通常と同じ）。
`hoverCall`
自体が `#busy`（本編の step 実行中）・`#procing`（DOM 非同期）・**冪等に再実行できない待ちタグ**
（`[trans]`/`[wait]`/`[quake]`/音待ち）の最中はホバー発火を捨てる。`[wait_tsy]`/`[wait_fx]` は
`#goSafe(viaCall)` が素通しできる（存在チェックの冪等実装）ので割り込み可。回帰は
`test/ScriptEngine_lay.test.ts`（`btn_onenterOnleave`）＋`test/ScriptEngine_txt.test.ts`
（`link_onenterOnleave`）＋`test/e2e/btnhover.e2e.ts`。

なお `onenter`/`onleave` の中身は `[pause_tsy][return]` 程度の軽いものであること（本家も同じ制約）。
サブルーチン内で `[wait]`／`[l]` すると本家同様そこで待ちに落ち、クリックを受ける。

`global` は両タグとも「受理はするが効果を持たない」扱いで決着（表示中は常にクリック可能＝本家の
`true` 相当が既定のため）。理由は `docs/tag.html` の `[link]` 欄。

## `[let_frame function=true]` 中の予約イベントは捨てる

呼んだフレーム内の関数が、`[event key='dom=…']` を予約した要素を自分で `click()` しても、
予約は実行しない（タグの処理中は予約を受けない。読み込み中の入力と同じ扱い）。飛びたい場合は、
関数の戻り値を見てシナリオ側で `[jump]` する。

## `[button]` の本家との差（未移植の棚卸し）

- `url`（クリックで URL を開く）は対応済み（2026-08-30）。`[link url=]` と同じ分岐で `BtnLayer` の
  クリック／Enter から `ScriptMng.navigateTo` へ。ここに残すのは以下。
- `onenter`/`onleave`：`[link]` と共通で実装済み（2026-08-31、上の節）。
- `event_at_down`（押した瞬間に発火）・`draggable`/`drag_*`/`dragmove_*`：**本家の `docs/tag.html`
  でも「（以下は未作成）」**。ドラッグ系はデザインモード／Moveable 再開時にまとめて。
- `style`/`style_hover`/`style_clicked`：本家は pixi の `TextStyle` JSON、こちらは CSS 文字列で受ける
  （移植上の置き換えであって欠落ではない）。
- 廃止扱い（本家も打ち消し線）：`hint_tate`/`hint_width`/`hint_color`/`hint_font`。

## `[quake]` の `delay` / `repeat` / `ease` / `yoyo`（凍結）

本家 `[quake]` がこの 4 属性を持つのは、実装が `[trans]` と同じトゥイーン枠（`CmnTween`）を
使い回している副産物であって、画面揺らしとしての仕様意図ではない（`docs/tag.html` の
`[stop_quake]` 欄でも触れている）。分家は「毎フレーム `[-hmax,+hmax]`／`[-vmax,+vmax]` の
ランダム位置へ跳ぶ（補間なし）」で実装しているため、イージング・ヨーヨー・繰り返し回数という
概念がそもそも無い。`time`＋`hmax`/`vmax` で機能は満たしており `[quake]` は 🟢。
特定レイヤだけの揺れや凝った動きが要るなら `[tsy path=…]`（立ち絵の揺れ演出はこれ）で表現できる。

## `[tsy]` の `render`（決着・CSS で等価）

子要素を合成してから不透明度を適用し、半透明時に差分画像の境界が二重に透けるのを防ぐ機能。
本家は pixi の RenderTexture へ焼く方式。bluesnovel は属性を読まないが、`alpha` を下げる `[tsy]`
では CSS の `opacity<1` が子要素をグループ不透明合成してから透過するため、render の主用途では
本家 `render=true` と同じ結果になる（2026-08-17 ピクセル比較で確認。`src/components/Lay.ts` の
`l.alpha` 直前のコメント参照）。位置・拡縮のみで親が不透明なケースはグループ化されないが、
その場合は境界の二重透け自体が起きないので実害なし。2026-08-20 発見、2026-08-27 決着。

## `[tsy]` の `arrive`（凍結・意図的な非対応）

本家：クリックキャンセル時、`arrive=true` ならアニメ終端まで飛ばして目標値で確定、`false` なら
その瞬間の補間値のまま停止（`LayerMng.ts:850` / `CmnTween.ts` の onEnd で `Object.assign(lay, hTo)`）。

bluesnovel：`arrive` 属性を受け付けず、**常に `true` 相当**。`[stop_tsy]` でも `[wait_tsy]` 中の
クリックでも時間切れでも、`ScriptMng.#beginTsy()` の `end()`（`ScriptMng.ts` の
「終了状態の確定」コメント）を必ず通って目標値で確定する。理由はストアを画面の唯一の現在値
とする設計（`ScriptMng.ts` / `ScriptEngine.ts` の `case 'tsy'` 冒頭コメント）：見た目だけ DOM に
書くと Memento の読み戻しや `[trans]` のレイヤ複製が演出前の値を拾うため、トゥイーンは必ず
ストアを動かし、畳むときも目標値を書き戻す。`false`（その場で停止＝中途半端な補間値をストアへ
確定して止める）はこの前提と噛み合わない。

技術的には「キャンセル時、その時点の `from` をストアへ書いて `kill()`」で実装可能だが、
使用例がまれで優先度は低い。実装するなら `#endTsy()` / `#stopTsyByLayer()` / `#goSafe()` の
`#tsyWaiting` 分岐に `arrive` フラグを配線し、`end()`（目標値で確定）を通さず
その時点の `from` をストアへ書いてから `kill()` する経路を足す。

## `[trans]` の `glsl=`（実装済み 2026-08-28）

`src/ts/TransGlsl.ts`（lazy import の生 WebGL モジュール）で実装。表・裏ページを `Snapshot.ts` で
1 枚ずつ画像化 → 全画面クワッドに裏を下地、user フラグメントシェーダ経由の表をアルファ合成 → rAF で
`tick` 0→1。本家サンプル `glsl_slide` の契約（`uSampler`／`tick`／`vTextureCoord`、rule 併用時は
`rule`／`vague`）＋分家で `resolution`（vec2）を追加して受ける。`delay=`・`ease=` はタグリファレンス
から属性説明ごと削除済み（2026-08-27）。

`glsl=` には**プリセット名**も書ける（2026-08-28）：`blur`（ぼかしながら消える）／`mosaic`（ブロックが
粗くなりながら消える）。実体は `src/ts/transPresets.ts`（`resolveTransGlsl()` が「名前ならそのシェーダ、
そうでなければソースそのもの」を返す＝`[add_fx]` の fx=/glsl= 分岐と同じ考え方だが属性 1 つで兼ねる）。
どちらも定番手法を再実装（MIT 相当）。回帰は `test/transPresets.test.ts`＋`test/e2e/trans.e2e.ts`。

設計の経緯は [ANIMATION_RESEARCH.md](ANIMATION_RESEARCH.md) §7、制約（iframe・動画が写らない等）は
`TransGlsl.ts` 冒頭コメント。

## `max_row`（凍結・本家自体が死んだ属性）

最大行数を超えたら自動改ページする想定の属性。本家 `skynovel_esm` でも `Grammar.ts` に
`max_row?: string` の型定義があるだけで、`TxtLayer.ts`/`TxtStage.ts` のどちらでも消費しておらず、
受理はするが黙って無視される死んだ属性と判明（2026-08-12 調査。`docs/tag.html` にも記載無し、
`test/argdef_parity.test.ts` にも既定値の記載無し）。`sys:sn.tagCh.canskip` と同じ構図で、本家
自体が未接続のため bluesnovel 側で先行実装するのは移植の範囲を超えるとして見送り。

## `sys:sn.tagCh.canskip`（凍結・本家自体が未接続）

クリック等でのテキストスキップ可否。本家でも読み書きできる変数として定義されているだけで、実際の
クリックスキップ処理（`TxtLayer.ts:816-818` の `click()`）はこの値を参照せず無条件にスキップする。
`msecWait` 等の兄弟変数のように起動時キャッシュへ読み込む処理も本家に無い
（`Variable.ts:126-132`）。本家自体が未接続のため、bluesnovel 側で先行接続するのは移植の範囲を
超えるとして見送り（2026-08-10 確認）。

## 本家でも効いていないもの（移植不要）

分家の不具合に見えても、本家と同じ動きなので直さない。

- **`[jump count=false]` は実質効かない**：`#eraseKidoku()` が未読へ戻すのは「そのタグの次の
  トークン」。`[jump]` の後には読まれない位置になる。`[call]` では次のトークンが戻り先なので意味が
  ある（`count` の既定は `[jump]` が true、`[call]` が false）
- **`[call clear_local_event]` は何もしない（廃止扱い）**：本家 `#call()` はローカルイベントを退避して空にした
  後で `[clear_event]` を呼ぶ。分家は属性を読まない
- **`[graph] id`**：本家の `id='break'`（待ちマーク）用。分家は待ちマークが `[graph]` と別実装
  なので、渡しても無視するだけでよい
- **`sys:sn.skip.mode='p'` の改ページ待ちをクリックで越えると、スキップも解除される**：本家も
  手動操作は常に `cancelAutoSkip()` する（2026-08-09 本家 web 版の実機で確認）。継続させたいなら
  本家に無い新機能になる

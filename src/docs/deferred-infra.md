# 着手保留の基盤

## デザインモード（凍結）

`Stage.tsx` の `ENA_DESIGN_MODE = false`。長押しで入れてしまうが、中で触れるのはレイヤの位置・
サイズだけで、触った結果をシナリオへ書き戻す先が無い。本家機能の大部分（音声・履歴・文字演出）が
揃っても、「調整 → 保存」の行き先が決まらない限り戻さない（2026-12-08 凍結）。

- **グループ位置指定/移動**：face 合成した画像群を1つの単位として、デザインモードで位置調整・
  移動する仕様の検討。再設計時、Moveable リサイズで差分画像（face）の `dx`/`dy` が絶対 px 指定
  のため拡大縮小に追随しない問題（`GrpLayer.tsx`）も併せて直す（書き戻し先が無いため今は保留。
  2026-08-10 調査）。
- `react-moveable` は凍結扱い。デザインモード着手までは不具合修正不要、コメントアウトで放置可。

## ESLint

`node node_modules/eslint/bin/eslint.js .` で0件を保つ。

`typescript-eslint` は TS 7 に未対応（[issue #10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940)、
TS 7.1 対応待ち）。そのため `package.json` で `typescript` を TS 6 の API（`@typescript/typescript6`）へ
向け、型検査とビルドの TS 7 は別名の `@typescript/native` で入れている（本家と同じ）。対応が出たら戻す。

- 直し方は本家に合わせる。ルールは緩めない。テストの `!` は `test/must.ts` の `must()`、
  E2E が覗く `globalThis` の値の型は `test/e2e/app/globals.d.ts`。直せない所だけ理由を書いて無効化
- `src` の `||` と、型の上では不要な実行時の条件は、動きが変わるので書き換えずに無効化している
- `eslint-plugin-import`（2.32.0 のまま更新停止、ESLint 10 対応 PR が未マージ）は
  `eslint-plugin-import-x` へ切替の候補。peerDependency が ESLint 10 を公式サポート済みで移行も軽微
  （`import/no-unresolved: 'off'` の1行だけ `import-x/` にプレフィックスを変える程度）。
  本家 `skynovel_esm` も同じ構成なので同時に対応する

## フレーム内幅 960 vs 1024（不具合ではない）

フレーム内幅が本家 960 に対しこちら 1024 なので bootstrap の `row-cols` が1列多くなる。合わせる
ならステージ実寸とフレーム幅の関係を再検討。

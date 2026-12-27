---
name: gallery-engine-switch
description: sn_galleryが使うbluesnovelを、npm公開版と手元の分家（file:../bluesnovel）の間で切り替えて実機確認する。「ギャラリーで手元の修正を確かめて」「ローカル参照にして」「公開版に戻して」等の依頼で使う。
allowed-tools: Bash(bun:*) Bash(cat:*) Bash(ls:*) Bash(ps:*) Bash(git diff:*) Bash(git status:*)
---

# sn_gallery のエンジン切り替え（公開版 ⇔ 手元の分家）

`../sn_gallery` は bluesnovel を本採用している。`src/web.ts` と `src/plugin/` が
`@famibee/bluesnovel/web` を直接 import しているので、**依存の指定を書き換えるだけでは
本家（skynovel_esm）には切り替わらない**。本家との比較が必要なときは、先にユーザーへ
方法を相談する。

commit・push はしない。

## 現在どちら向きか確認する

`sn_gallery` 直下で：

```bash
git diff package.json
cat package.json
```

`dependencies["@famibee/bluesnovel"]` が `^x.y.z` なら公開版、`file:../bluesnovel` なら手元の分家。

## 手元の分家へ切り替える

1. `dist/` を最新にする（利用側が読むのは `dist/`）。`bluesnovel` の `bun run watch` が動いていれば
   ビルドしない。動いていなければ `bluesnovel` で `bun run build`
2. `sn_gallery/package.json` の指定を `"@famibee/bluesnovel": "file:../bluesnovel"` にする
3. `sn_gallery` 直下で `bun install`
4. ブラウザをリロードして確認する（playwright-cli スキル）

## dev サーバー

- ポートは 8082（`vite.config.ts`）。`ps aux | grep "sn_gallery.*vite"` で確認し、
  無ければユーザーに起動を確認する。
- 起動中の vite は **kill しない**。依存を切り替えた後はリロードで足りる。反映されない
  場合のみ `sn_gallery/node_modules/.vite` を消すことを検討する。

## 作業後

- `file:../bluesnovel` のままでよい。公開版へ戻すのは、ユーザーの指示があるときだけ
  （2026-09-05 の指示）。
- 何を指したまま終えたかを報告する。`file:` 指定はコミット対象にしない。
- `bun install` で無関係な依存も上がることがあるので、`git diff bun.lock` を確認する。

## スクショの保存先

`playwright-cli screenshot --filename=<path>` で撮る。`test/.ss/`（gitignore 済み）を使う。

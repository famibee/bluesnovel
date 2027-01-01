# Changelog

## [0.20.2](https://github.com/famibee/bluesnovel/compare/v0.20.1...v0.20.2) (2027-01-01)


### Bug Fixes

* **Grammar:** 閉じていないタグなどで固まる不具合を修正 ([6edf101](https://github.com/famibee/bluesnovel/commit/6edf1018b8715694019b2d125df621925733fdd7))
* **lay:** 負の拡縮の画像の位置を本家に合わせる ([a38a076](https://github.com/famibee/bluesnovel/commit/a38a076e352959f33ebbf40e3ea53ed93a038d13))
* **ScriptEngine:** [reload_script]で編集や言語の切り替えが反映されないのを修正 ([b550095](https://github.com/famibee/bluesnovel/commit/b5500956f2b027e1f4cbfa12cb7592ad525bde58))
* **ScriptEngine:** 誤りがあれば停止し、停止・しおり・予約まわりの不具合を直す ([0a8a16b](https://github.com/famibee/bluesnovel/commit/0a8a16b3bd7b7388791aeacc5e922c2ac1bfb73d))
* **snd:** BGMの絞りと、フェードアウトまわりの不具合を直す ([4420ba5](https://github.com/famibee/bluesnovel/commit/4420ba53ed500e757d29a1b79acdad5f63d8fbd7))


### Performance Improvements

* **snapshot:** アプリ版の[snapshot]撮影を速くする ([dc8136f](https://github.com/famibee/bluesnovel/commit/dc8136fb72074f9342952909a358a5c424970c7f))

## [0.20.1](https://github.com/famibee/bluesnovel/compare/v0.20.0...v0.20.1) (2026-12-09)


### Bug Fixes

* **app:** [snapshot]のダウンロード保存を、ダウンロードフォルダへの直接書き込みにする ([dc31779](https://github.com/famibee/bluesnovel/commit/dc31779a856e0b435c1c262c16bdc5ff469a8ba3))
* **app:** [snapshot]のネイティブ撮影で、撮影の間だけフレームを隠し描画反映を待って撮る ([206a7b1](https://github.com/famibee/bluesnovel/commit/206a7b1b20277afb7265f35d5433d6da78745798))

## [0.20.0](https://github.com/famibee/bluesnovel/compare/v0.19.0...v0.20.0) (2026-12-08)


### Features

* **app:** [export]/[import]を本家と同じ.spdにし、入力と保存の不具合を直す ([f9b22cd](https://github.com/famibee/bluesnovel/commit/f9b22cda5bd6e25a6482760950e498cb318d355f))


### Bug Fixes

* **app:** Windowsで中クリックが効かない件と、起動ログのERR_FILE_NOT_FOUNDを直す ([f9b22cd](https://github.com/famibee/bluesnovel/commit/f9b22cda5bd6e25a6482760950e498cb318d355f))
* **app:** アプリ版で開くURLのスキームを制限する ([8c7e539](https://github.com/famibee/bluesnovel/commit/8c7e53906e77c87585a9aa9a63ac8690d0c3775a))
* **input:** 読み込み中・フレーム・マウスやタッチの入力の不具合を直し、ホイールの向きを本家に合わせる ([f9b22cd](https://github.com/famibee/bluesnovel/commit/f9b22cda5bd6e25a6482760950e498cb318d355f))
* **save:** [clearsysvar]・[close]・[export]・[import]で保存内容が失われたり古くなったりする件を直す ([8c7e539](https://github.com/famibee/bluesnovel/commit/8c7e53906e77c87585a9aa9a63ac8690d0c3775a))
* **save:** 保存直後に閉じるとしおりが失われる件を直す ([f9b22cd](https://github.com/famibee/bluesnovel/commit/f9b22cda5bd6e25a6482760950e498cb318d355f))
* 入力・URL・プレイデータの扱いを本家とそろえ、不具合を直す ([8c7e539](https://github.com/famibee/bluesnovel/commit/8c7e53906e77c87585a9aa9a63ac8690d0c3775a))

## [0.19.0](https://github.com/famibee/bluesnovel/compare/v0.18.1...v0.19.0) (2026-12-06)


### ⚠ BREAKING CHANGES

* アプリ版の保存場所と、本家と違っていた設定・組み込み変数・イベントを揃え、本家データを引き継ぐ
* engines.node を >=26.13.0 に変更。motion を 15、electron-store を 12 へ更新。

### Features

* **app:** [update_check]でダウンロードしたファイルを、配布元のsha512と照合する ([39257a3](https://github.com/famibee/bluesnovel/commit/39257a3f4b43e350d90262e5bbf201dde1176091))
* Node.js の要件を 26.13 以上へ上げ、アプリ版の保存と撮影の不具合を修正 ([2801a9b](https://github.com/famibee/bluesnovel/commit/2801a9b9987864d9f07ecb81dfe6051306e6d089))


### Bug Fixes

* **app:** [update_check]が了解の前にダウンロードを始め、失敗しても完了と表示する件を修正 ([d16da7a](https://github.com/famibee/bluesnovel/commit/d16da7a35c47f97d00669b5bb6eb4a6a5da5c9b2))
* **app:** unzipが壊れたzipで展開先を消してしまう件を修正 ([0a776c6](https://github.com/famibee/bluesnovel/commit/0a776c632edd4aa8ac38445bc55e580ab8ad13f1))
* **app:** Windowsでアプリ版の全リクエストが403になる件を修正 ([507ed52](https://github.com/famibee/bluesnovel/commit/507ed524f4b1c1f0a13600a6d0fd86784a344818))
* **app:** アプリ版で const.sn.isApp が false のままになる不具合を修正 ([2801a9b](https://github.com/famibee/bluesnovel/commit/2801a9b9987864d9f07ecb81dfe6051306e6d089))
* **build:** ビルドに失敗しても終了コードが0になり、Windowsでは型定義が出ない件を修正 ([5f0e0ad](https://github.com/famibee/bluesnovel/commit/5f0e0adf33891415a233366515130d50029a9eac))
* **config:** https:// で始まる指定がサーチパス扱いになる件を修正 ([bb75398](https://github.com/famibee/bluesnovel/commit/bb753985e83eaadb12761bc4f5b56918a3c02a99))
* **crypto:** [reload_script]後に画像が空になる件と、画像1枚の復号失敗で[load]全体が止まる件を修正 ([ee8e4b8](https://github.com/famibee/bluesnovel/commit/ee8e4b8af8cc44957d8b621c7c4b94c0441a5a05))
* **crypto:** 暗号化構成で、撮影した画面や文字枠などの画像が抜ける件を修正 ([2b7b431](https://github.com/famibee/bluesnovel/commit/2b7b4315e3b3ce3f1eade101a8909bb2bf3a697e))
* **crypto:** 暗号化構成で[graph]のインライン画像と[load]後の画像ボタンが表示されない件を修正 ([3823e82](https://github.com/famibee/bluesnovel/commit/3823e8252951aa2533fade4a185bf000e2aff911))
* **focus:** チェックボックス・ラジオ群・select の操作と、ゲームパッドの離し・十字キーを修正 ([82f4268](https://github.com/famibee/bluesnovel/commit/82f4268fd3e872deb2d1f965ea956f4feae3c967))
* **FrameMng:** フレーム内のkeyupを中継し、非表示フレームのフォーカスを外す ([e1f2ba5](https://github.com/famibee/bluesnovel/commit/e1f2ba50e76136941fee9e03e2387242a404782f))
* **frame:** フレームの相対パス・ページ遷移・入力欄の操作の不具合を修正 ([b76c01e](https://github.com/famibee/bluesnovel/commit/b76c01e16776e765c462decac79cebc81714f580))
* **kinsoku:** 禁則文字に正規表現の記号を指定すると壊れる件を修正 ([84e3f60](https://github.com/famibee/bluesnovel/commit/84e3f605108881531c8264bc18e9142b1f444edd))
* **ruby:** %を含むルビで例外になる件を修正 ([4f21dab](https://github.com/famibee/bluesnovel/commit/4f21dab3f4888036590b03d670314dc25ec5ba24))
* **save:** [record_place]を通らない[save]のしおりが[load]できない不具合を修正 ([da302cf](https://github.com/famibee/bluesnovel/commit/da302cfe7bce008a8d719c984a00b25560a9f618))
* **save:** [record_place]直後の本文と変数が[load]で二重になる不具合を修正 ([df2c053](https://github.com/famibee/bluesnovel/commit/df2c0530d2ba49bfc41520a6951cbac99ead73ac))
* **save:** しおりの読込で[autowc]の文字ごとの待ちが戻らない件を修正 ([9fc4b00](https://github.com/famibee/bluesnovel/commit/9fc4b00c83bccfc2d42cc84608f06b04d9f35558))
* **save:** 中身の欠けたプレイデータを[import]すると落ちる件を修正 ([a00a895](https://github.com/famibee/bluesnovel/commit/a00a895f405b91e9d31720c0bcf9312ab44093fa))
* **save:** 演出中のしおりの復元と、暗号化画像の復号待ち・失敗の不具合を修正 ([27c5dba](https://github.com/famibee/bluesnovel/commit/27c5dbabfc5589f1ec1cd2584ea06aa6d109749c))
* **save:** 起動時の読み込み前の書き出しで、保存データが消える不具合を修正 ([2801a9b](https://github.com/famibee/bluesnovel/commit/2801a9b9987864d9f07ecb81dfe6051306e6d089))
* **script:** [jump]でifの分岐から抜けたときの枠残りと、label省略の自己ジャンプを修正 ([0cd8b07](https://github.com/famibee/bluesnovel/commit/0cd8b07b26a5c1d0c852946172e4ff1cf5a4618d))
* **script:** しおり復元後の本文表がObject.prototypeを継承していた件を修正 ([7c57297](https://github.com/famibee/bluesnovel/commit/7c572971713564a03e60bdcb5ff0d8c583e0f812))
* **script:** フェード中の[volume]・[button fn=]の読み込み中の進行・しおり読込後の[tsy_frame]を修正 ([dcfeb6a](https://github.com/famibee/bluesnovel/commit/dcfeb6a2b87c06cb801be836b2c80b59294b93ee))
* **script:** 消えていくフェード（[fadeoutse]等）の最中の[volume]で、音が途中で戻る件を修正 ([a161de7](https://github.com/famibee/bluesnovel/commit/a161de737314cf76d8ae4d5c6e69f3494426844c))
* **snapshot:** b_color=が下地に隠れる件と、web版の画像にフォントが使われない件を修正 ([af16eba](https://github.com/famibee/bluesnovel/commit/af16ebab3bca05e09debaad3fb26f1560328519a))
* **snd:** [xchgbuf]の再生中フラグと、絞っていないVOICE終了でBGM音量を上書きする件を修正 ([2b1b7c9](https://github.com/famibee/bluesnovel/commit/2b1b7c92f0bafc617904333fbc68af35cd99f89a))
* **snd:** SafariでMP3の尺が伸び、ループに切れ目が出る件を修正 ([a2f09ee](https://github.com/famibee/bluesnovel/commit/a2f09ee170a2457660ff5fb97033165cbbec5168))
* **snd:** 同じバッファで鳴らし直すと、古いフェードで止まる・再生中フラグが倒れる・BGMの絞りが戻る件を修正 ([718c2e8](https://github.com/famibee/bluesnovel/commit/718c2e8ee2daf8d8c083c3bf5b4ede4beb1a6002))
* **trans:** [trans rule=]の開始直後に裏ページが一瞬出る件と、暗号化構成のルール画像を直す ([3094e30](https://github.com/famibee/bluesnovel/commit/3094e30f589aea990401385030e8bfa75c9d1925))
* **trans:** [trans time=0]・[finish_trans]直後の場面混入と、[trans glsl= rule=]のルール画像取得失敗を修正 ([4c41057](https://github.com/famibee/bluesnovel/commit/4c41057df6f3ac2d6e343da715b7de8e7646b73b))
* **trans:** ルール画像を先読みし、読み込めない時はトレースに出す ([bf56dbf](https://github.com/famibee/bluesnovel/commit/bf56dbfe45baed44ab9dfd705b8d3806e9830870))
* **tsy:** [tsy chain=]の後続が始まらない・止めた後続が復活する不具合を修正 ([80ea797](https://github.com/famibee/bluesnovel/commit/80ea7972652ed4d346627a3ad6b119b63538810a))
* **tsy:** 乱数範囲が上限を超える件と、chain=の自己指定・複数指定を修正 ([a5980ac](https://github.com/famibee/bluesnovel/commit/a5980acaefcd2547b3ebcd41255313e20a791d0b))
* **ui:** [add_frame]の読み込みに失敗すると、壊れたiframeと登録が残る件を修正 ([267df30](https://github.com/famibee/bluesnovel/commit/267df30cd666e3bd8440135760bfa193eb8c7a9b))
* **ui:** FxImgの読み込み中の変更落ち・ボタンfitの再測定・ボタンのツールチップ残りを修正 ([5250c55](https://github.com/famibee/bluesnovel/commit/5250c559852ff1245bdb33bbbd46aa5904db261c))
* **ui:** フレーム内にフォーカスがあるままウインドウを離れると、押したキーの状態が残る件を修正 ([92e18b8](https://github.com/famibee/bluesnovel/commit/92e18b8131e6c23a8a3850554e05313cd3f37e3c))
* **ui:** ホバー中の[link]が消えたときのツールチップ残りを修正 ([52bc90c](https://github.com/famibee/bluesnovel/commit/52bc90c7f7eeea0bd791736f16e87b412aaf9333))
* **ui:** 読み戻りから最新へ戻ると文字送りがやり直される件と、isTypingが最後に書いた者勝ちになる件を修正 ([38c83fb](https://github.com/famibee/bluesnovel/commit/38c83fb9e6729fade48965cfdd9e8b8eafba663a))
* **var:** [clearsysvar]の後、音量などのsys:の値が反映されない件を修正 ([2c6bb93](https://github.com/famibee/bluesnovel/commit/2c6bb933818b16ec29dbfc099b386c979dd2cf6b))
* **wait:** [wv]の二重進行と、[wait_tsy]中のジャンプ先をトゥイーン終了が越える件を修正 ([af9ae43](https://github.com/famibee/bluesnovel/commit/af9ae4334f7ae13316165158f363e17c62f0bd84))
* **wv:** 動画の読み込み前に打ち切ると1回目のキーが無効になる不具合を修正 ([8353a0e](https://github.com/famibee/bluesnovel/commit/8353a0ec330e541d635e10956e8e38c0a8d55a16))
* アプリ版の保存場所と、本家と違っていた設定・組み込み変数・イベントを揃え、本家データを引き継ぐ ([1d8851d](https://github.com/famibee/bluesnovel/commit/1d8851db9cd92542f9b81b4183f464120c734f2f))
* デバッグ表示の文言がHTMLとして解釈される件を修正 ([383e254](https://github.com/famibee/bluesnovel/commit/383e254a732d4a5bd064a575bc110a17888e845a))
* ホイールで読み進めるときの古い状態と、しおり復元でプラグインレイヤーの種別が失われる件を修正 ([a33f044](https://github.com/famibee/bluesnovel/commit/a33f04475fd2fcc03fa349a3b964a8b75e181099))

## [0.18.1](https://github.com/famibee/bluesnovel/compare/v0.18.0...v0.18.1) (2026-09-16)


### Bug Fixes

* **crypto:** 暗号化構成でアニメシート・ボタン画像が表示されない不具合を修正 ([486b27b](https://github.com/famibee/bluesnovel/commit/486b27b37c5f771bc83988c8dd7bbef7f0fa54ca))

## [0.18.0](https://github.com/famibee/bluesnovel/compare/v0.17.0...v0.18.0) (2026-09-15)


### Features

* **snapshot:** b_color属性でCSS色名を受け付けるように ([c0be241](https://github.com/famibee/bluesnovel/commit/c0be241900a28e25fe8e252c69ab69be12dc53cc))


### Bug Fixes

* **CmnLib,ScriptEngine:** [lay b_color=]がCSS色名を受け付けない不具合を修正 ([aa76c21](https://github.com/famibee/bluesnovel/commit/aa76c21b66957188ad463f0716c92b40e2945186))
* **ScriptMng:** 暗号化構成で[trans]と画像復号待ちが競合し真っ暗になる不具合を修正 ([aa76c21](https://github.com/famibee/bluesnovel/commit/aa76c21b66957188ad463f0716c92b40e2945186))
* **Stage:** 全画面時、窓がステージより狭いと二重に縮小される不具合を修正 ([c0be241](https://github.com/famibee/bluesnovel/commit/c0be241900a28e25fe8e252c69ab69be12dc53cc))
* **store:** [clear_lay]がボタンの位置(left/top)まで消してしまう不具合を修正 ([63f2cce](https://github.com/famibee/bluesnovel/commit/63f2cce1d9a895ef341755fede0173cd32496fe1))
* **TxtLayer:** レイヤ自体のleft/topがボタンに伝わっていなかった不具合を修正 ([63f2cce](https://github.com/famibee/bluesnovel/commit/63f2cce1d9a895ef341755fede0173cd32496fe1))

## [0.17.0](https://github.com/famibee/bluesnovel/compare/v0.16.1...v0.17.0) (2026-09-15)


### Features

* update_check失敗時に出版者サイトを開くか確認するダイアログを追加 ([df0cde6](https://github.com/famibee/bluesnovel/commit/df0cde630b3550364a4b7f1ae98bc5621ded9353))

## [0.16.1](https://github.com/famibee/bluesnovel/compare/v0.16.0...v0.16.1) (2026-09-12)


### Bug Fixes

* **ci:** release PRの自動マージが検索インデックス遅延で無効化される不具合を修正 ([5257010](https://github.com/famibee/bluesnovel/commit/5257010e8b657a6000032cfda4711cb8ab304783))
* **sn:** [l]直後の禁則番兵をダミー全角スペースから実文字先読みへ ([dff50e5](https://github.com/famibee/bluesnovel/commit/dff50e5583b46b38ab5fddc139a38b750a56dabd))
* **text:** 縦書きで複数文字ルビが列頭に来ると隙間が異常に広くなる不具合を修正 ([dff50e5](https://github.com/famibee/bluesnovel/commit/dff50e5583b46b38ab5fddc139a38b750a56dabd))

## [0.16.0](https://github.com/famibee/bluesnovel/compare/v0.15.4...v0.16.0) (2026-09-12)


### Features

* **app:** update_checkのURL上書き機構を本家から移植 ([c10e6c9](https://github.com/famibee/bluesnovel/commit/c10e6c9fba90bcebd894fc5cf85f6effc057cc44))


### Bug Fixes

* **app:** update_checkがサーバーに接続できない場合のエラーメッセージを改善 ([eec8e0c](https://github.com/famibee/bluesnovel/commit/eec8e0cda591b4c9da6dc596d2f1ef2284a33665))
* **app:** マルチモニタ構成変更後にウインドウが画面外へ出て非表示になる不具合を修正 ([ae00ca8](https://github.com/famibee/bluesnovel/commit/ae00ca81f6e21916a6196d9bd78ca9e9e6cce1f8))

## [0.15.4](https://github.com/famibee/bluesnovel/compare/v0.15.3...v0.15.4) (2026-09-11)


### Bug Fixes

* **txt-layer:** テキストレイヤーの透明領域が下のレイヤーの[link]クリックを奪う不具合を修正 ([b61fc6b](https://github.com/famibee/bluesnovel/commit/b61fc6b0a43267abe5afb41a1699f189e0f8d18f))

## [0.15.3](https://github.com/famibee/bluesnovel/compare/v0.15.2...v0.15.3) (2026-09-11)


### Bug Fixes

* **txt-layer:** 文字レイヤの常時オレンジ点線ボーダーを削除 ([ba6bedd](https://github.com/famibee/bluesnovel/commit/ba6bedd0d01ac41999a3a0dc38006ec9fa4f1571))

## [0.15.2](https://github.com/famibee/bluesnovel/compare/v0.15.1...v0.15.2) (2026-09-11)


### Bug Fixes

* **grammar:** splitAmpersand()が===を含む式を誤分解するバグを修正 ([cb988d8](https://github.com/famibee/bluesnovel/commit/cb988d849f3c5a8129093d1e8613feda00014507))

## [0.15.1](https://github.com/famibee/bluesnovel/compare/v0.15.0...v0.15.1) (2026-09-11)


### Bug Fixes

* **blendmode:** plus-darkerをサポート対象から除外 ([4825312](https://github.com/famibee/bluesnovel/commit/4825312f74c83273c13c75eeadbc5912e40d7a65))

## [0.15.0](https://github.com/famibee/bluesnovel/compare/v0.14.0...v0.15.0) (2026-09-10)


### Features

* **blendmode:** CSS &lt;blend-mode&gt; 全種を受け付ける（分家独自） ([8490baf](https://github.com/famibee/bluesnovel/commit/8490baf75f826d00f62ba2ca9a818cc52cce609d))

## [0.14.0](https://github.com/famibee/bluesnovel/compare/v0.13.0...v0.14.0) (2026-09-07)


### Features

* **page:** [page place=N] でバックログ行から場面へジャンプ（分家独自） ([45c822c](https://github.com/famibee/bluesnovel/commit/45c822cb6f1c6b2f9fae601f4f45bbc3088a7298))


### Bug Fixes

* **app:** preload の contextBridge 公開を待ってから IPC を呼ぶ ([c2f5718](https://github.com/famibee/bluesnovel/commit/c2f5718d933ddd385358089c44b26cdc43c23d9c))
* **docs/tag.html:** 内部リンク dev.md → dev.html ([2829c67](https://github.com/famibee/bluesnovel/commit/2829c67c013be37c4b8801ab18a23656e626f48c))
* **txt:** [l]/[p] visible=false で待ちマーク（改ページ記号）を描かない ([d2dff2a](https://github.com/famibee/bluesnovel/commit/d2dff2a3d5c561925892b4470ce4de498f3fb192))
* **txt:** 文字レイヤの box-sizing を本家準拠の border-box に戻す ([c2f5718](https://github.com/famibee/bluesnovel/commit/c2f5718d933ddd385358089c44b26cdc43c23d9c))

## [0.13.0](https://github.com/famibee/bluesnovel/compare/v0.12.1...v0.13.0) (2026-09-06)


### Features

* **sn:** [dump_script]を実装（実行中スクリプトの外部エディタ連携） ([922b16a](https://github.com/famibee/bluesnovel/commit/922b16a738057fceb2029c8d13cd1affc5d0b9e6))
* **sn:** [dump_script]を実装（実行中スクリプトの外部エディタ連携） ([922b16a](https://github.com/famibee/bluesnovel/commit/922b16a738057fceb2029c8d13cd1affc5d0b9e6))
* **sn:** [dump_script]実装と[dump_stack]の桁対応 ([54edc97](https://github.com/famibee/bluesnovel/commit/54edc97fc5bf3a0d113fa3e3bd7aca26328d3c4a))

## [0.12.1](https://github.com/famibee/bluesnovel/compare/v0.12.0...v0.12.1) (2026-09-05)


### Bug Fixes

* **sn:** プロジェクト切替を跨いだプラグインresumeが旧ScriptMngを起こす不具合を修正 ([eb34835](https://github.com/famibee/bluesnovel/commit/eb34835c7eddb03b6dada35a77ae891281fde625))

## [0.12.0](https://github.com/famibee/bluesnovel/compare/v0.11.0...v0.12.0) (2026-09-05)


### Features

* **add_fx:** [add_fx tex=] で対象レイヤの画像とは別のテクスチャを渡せるように ([d908315](https://github.com/famibee/bluesnovel/commit/d9083150e23b33ae4c1b45cea1d4f05dc9f8ca2a))
* **add_fx:** tex= の[load]復元をcrypto:true構成でも正しく行う ([4d79f2c](https://github.com/famibee/bluesnovel/commit/4d79f2cebdda0e17e6deca8a379eb1d6ae066a47))
* **add_fx:** tex= を crypto:true 構成でも復号して使えるように ([f3ed9f6](https://github.com/famibee/bluesnovel/commit/f3ed9f6d685fe0ddc4bd3785914b94a0077b5342))


### Bug Fixes

* **sn:** [lay b_pic=] のライブ経路を crypto:true 構成でも復号する ([9018dac](https://github.com/famibee/bluesnovel/commit/9018dac119fed05c408eb1d25796303589e49166))

## [0.11.0](https://github.com/famibee/bluesnovel/compare/v0.10.0...v0.11.0) (2026-09-04)


### Features

* **sn:** [add_fx fx=blur] とシェーダエフェクトの「時間軸ランプ」基盤 ([33524a5](https://github.com/famibee/bluesnovel/commit/33524a5541adc6e57540d388abf86932ef8a9264))
* **sn:** [add_fx] に grayscale / sepia プリセット、reverse の巻き戻し不具合を修正 ([e6215ed](https://github.com/famibee/bluesnovel/commit/e6215edf9d99a2094d9c21dbc493c7700bc2e767))
* **sn:** [add_fx] に negative / tint プリセット ([00c1eb8](https://github.com/famibee/bluesnovel/commit/00c1eb84e77aa2cd4c5865c522c263c9d8a3728f))
* **sn:** フィルタ noise を feTurbulence 近似で対応（本家22種すべて対応に） ([537d247](https://github.com/famibee/bluesnovel/commit/537d2470fb31340a14b865b7e16199658d219f49))


### Bug Fixes

* **sn:** [add_fx] 適用初回に表情差分（DOM face）が一瞬消えるのを修正 ([49be534](https://github.com/famibee/bluesnovel/commit/49be53442d0749c3650c9fb94accc0f9263456c2))

## [0.10.0](https://github.com/famibee/bluesnovel/compare/v0.9.0...v0.10.0) (2026-09-03)


### Features

* **sn:** [def_fx pad= / pad_b=] で fx キャンバスを基本画像の枠外へ広げる ([45b90e7](https://github.com/famibee/bluesnovel/commit/45b90e745f57d4bab495d999901ebf6206f8e239))

## [0.9.0](https://github.com/famibee/bluesnovel/compare/v0.8.0...v0.9.0) (2026-09-03)


### ⚠ BREAKING CHANGES

* **sn:** [add_fx fx=snow] を積雪レイヤ方式へ刷新（glslsandbox e#36547.0 由来 / MIT）
* **sn:** [add_fx] の生 glsl= を新タグ [def_fx name= glsl=] へ分離

### Features

* **sn:** [add_fx fx=fireworks] に p2=（横位置）を追加 ([5e5b72d](https://github.com/famibee/bluesnovel/commit/5e5b72def8911ec5a944c72680bab103f91bfe32))
* **sn:** [add_fx fx=fireworks] を組み込みプリセットに追加（冠菊花火 / MIT） ([65535d5](https://github.com/famibee/bluesnovel/commit/65535d59940b92f08e16b008fd18a2c7b7df2da1))
* **sn:** [add_fx fx=snow] を積雪レイヤ方式へ刷新（glslsandbox e[#36547](https://github.com/famibee/bluesnovel/issues/36547).0 由来 / MIT） ([2b0d9bb](https://github.com/famibee/bluesnovel/commit/2b0d9bb8f7d2206765a686c5a25bc0782a1f3316))
* **sn:** [add_fx loop=false] で単発エフェクトの尺を [def_fx duration=] から解決 ([ee2f62a](https://github.com/famibee/bluesnovel/commit/ee2f62a7874a7da0c00fde1807d56230f3186460))
* **sn:** [add_fx] の生 glsl= を新タグ [def_fx name= glsl=] へ分離 ([daecf95](https://github.com/famibee/bluesnovel/commit/daecf950e04aacb0a265dcd8308dbaf0ab196532))
* **sn:** [def_fx] シェーダに汎用入力ポート p1〜p4 / color を追加 ([894bc9c](https://github.com/famibee/bluesnovel/commit/894bc9cbb93e21f729e8f44e46364fe4a60c5d29))


### Bug Fixes

* **sn:** [add_fx fx=rain] が下から上へ降る ([daecf95](https://github.com/famibee/bluesnovel/commit/daecf950e04aacb0a265dcd8308dbaf0ab196532))
* **sn:** [lay break_fixed=] 待ちマーカー原点を getComputedStyle 実測へ（style= の padding 指定に追従） ([36b0e9b](https://github.com/famibee/bluesnovel/commit/36b0e9b199308be9836643828d12bf0115c4433d))
* **sn:** ギャラリー埋め込み時の [toggle_full_screen] が全画面化されず左上寄せになる ([90c09b3](https://github.com/famibee/bluesnovel/commit/90c09b37e1963431677356c669940dc3cbc093ea))
* **sn:** 同一内容の単発 fx を [clear_fx]→[add_fx] で撃ち直すと2回目が発火しない ([ee2f62a](https://github.com/famibee/bluesnovel/commit/ee2f62a7874a7da0c00fde1807d56230f3186460))
* **sn:** 禁則処理が自然折り返しの受理後に行の起点を見失い「ー」等で誤って追い出す不具合 ([c3e1bd8](https://github.com/famibee/bluesnovel/commit/c3e1bd84f52e99825708469bc7f925db0993aac0))


### Performance Improvements

* **sn:** 禁則 effect の deps から chWait/autowc を外す（/simplify 第8弾） ([c6a003e](https://github.com/famibee/bluesnovel/commit/c6a003ebda01881532f962ab75cfe158d7d2246f))
* **sn:** 禁則処理の測り直しを走査範囲に限定（/simplify 第7弾） ([d0d4923](https://github.com/famibee/bluesnovel/commit/d0d4923fa774c2abeee61cd25ec8060183e80500))

## [0.8.0](https://github.com/famibee/bluesnovel/compare/v0.7.0...v0.8.0) (2026-08-30)


### Features

* **sn:** [button url=] を実装（[link url=] と同じ経路で別タブを開く） ([128a910](https://github.com/famibee/bluesnovel/commit/128a9100223a4a435e778e3392dd6aa7bda0a413))
* **sn:** [button url=] を実装（[link url=] と同じ経路で別タブを開く） ([d631e22](https://github.com/famibee/bluesnovel/commit/d631e221b44ccd13209111b78513d8e75b922295))
* **sn:** [ch_out_style] 文字消去アニメを実装（ゴーストspan方式） ([65561b5](https://github.com/famibee/bluesnovel/commit/65561b50ebc5930387895664703cb322d1a7c969))
* **sn:** [link]/[button] の onenter/onleave（ホバーでラベルコール） ([c2ce89f](https://github.com/famibee/bluesnovel/commit/c2ce89f0714240a01045001a9e456fc55588329c))


### Bug Fixes

* **sn:** [span in_style=]＋[clear_text]で文字出現演出が撃ち直されない ([731fd1d](https://github.com/famibee/bluesnovel/commit/731fd1d23d6c83c1e3362dc949e71d285c9a9234))


### Performance Improvements

* **sn:** 不可視 back ページで無限 [tsy] 中の back サブツリー再描画を止める ([2e20143](https://github.com/famibee/bluesnovel/commit/2e20143185d6df3afa5a99c17fd00f0bdff022f4))

## [0.7.0](https://github.com/famibee/bluesnovel/compare/v0.6.0...v0.7.0) (2026-08-28)


### Features

* **sn:** [add_fx glsl=] 生シェーダを有効化＋契約名を [trans glsl=] と統一 ([9a223f6](https://github.com/famibee/bluesnovel/commit/9a223f6b42ad8f2b3277df92ed6fe6288911e97a))
* **sn:** [add_fx] アニメ png シートの face を fx のテクスチャへ毎フレーム転写 ([1023fd4](https://github.com/famibee/bluesnovel/commit/1023fd46abb2a7fb7cce4bedea815582da8cc4aa))
* **sn:** [add_fx] に静止 face 差分の合成を通す ([69b1dc4](https://github.com/famibee/bluesnovel/commit/69b1dc4d2745d42b7106ee32e7122d6eeeb32c5e))
* **sn:** [add_fx] プリセットに snow / rain を追加 ([638d8de](https://github.com/famibee/bluesnovel/commit/638d8decdf9fe965dde39846f71ac3d295693911))
* **sn:** [add_fx] 動画レイヤ／動画 face／アニメ png シート基本画像を fx のテクスチャへ ([9b855f0](https://github.com/famibee/bluesnovel/commit/9b855f0c958530588e872f820ddbd00f126b6c4c))
* **sn:** [add_fx] 無名 fx をレイヤスコープで #fxN 採番／docs 追記／上下反転を修正 ([5abb0f2](https://github.com/famibee/bluesnovel/commit/5abb0f2dcc86c90284aef88670d2b7786cf59a36))
* **sn:** [add_fx] 無名 fx をレイヤスコープで #fxN 採番＋docs 追記 ([5abb0f2](https://github.com/famibee/bluesnovel/commit/5abb0f2dcc86c90284aef88670d2b7786cf59a36))
* **sn:** [pause_fx]/[resume_fx] 実装（FxRunner に制御ハンドル） ([6f31c74](https://github.com/famibee/bluesnovel/commit/6f31c74e0643182fa8879658b84f5dac81f0c8c0))
* **sn:** [trans glsl=blur/mosaic] プリセット・トランジション ([672dcff](https://github.com/famibee/bluesnovel/commit/672dcff34c37934eac789bc58b4954f521a647c6))
* **sn:** [trans] 後の不可視 back ページで [add_fx] の rAF を凍結 ([6b25c5d](https://github.com/famibee/bluesnovel/commit/6b25c5dddf2d4d942d41af4a786afe5d2f8572a2))
* **sn:** [wait_fx] 実装＋fx pause/resume を [pause_fx]/[resume_fx] に改名 ([76ac03b](https://github.com/famibee/bluesnovel/commit/76ac03b56a3ac8071f27c64303185fd75d63d319))


### Bug Fixes

* **sn:** [add_fx] 構成切替で立ち絵が一瞬消える不具合 ([f4cd45d](https://github.com/famibee/bluesnovel/commit/f4cd45dcda20ae538b43546c64114cf25e46f790))


### Performance Improvements

* **sn:** 不可視 back ページで &lt;video&gt; のデコードを止める ([24f7d62](https://github.com/famibee/bluesnovel/commit/24f7d62cbab0839db93f268093290dcf037e3c22))
* **sn:** 不可視 back ページでアニメ png シートのコマ送りを止める ([b6947d2](https://github.com/famibee/bluesnovel/commit/b6947d219458ec3b506433f869ce655dab49c6ba))

## [0.6.0](https://github.com/famibee/bluesnovel/compare/v0.5.0...v0.6.0) (2026-08-27)


### Features

* **sn:** [add_fx]/[clear_fx] 立ち絵シェーダエフェクトの最小スパイク ([18902d0](https://github.com/famibee/bluesnovel/commit/18902d0d396dbeb08ffab80ecdd018260c56c960))

## [0.5.0](https://github.com/famibee/bluesnovel/compare/v0.4.1...v0.5.0) (2026-08-27)


### Features

* **sn:** [lay]/[add_lay]のプラグインレイヤーにisWait対応を追加 ([d35064c](https://github.com/famibee/bluesnovel/commit/d35064cf63c4714a37a912a096ac9cdb826f55c1))
* **sn:** [span]のr_alignに対応、wait系の実装済み確認とdocs更新 ([e9f6065](https://github.com/famibee/bluesnovel/commit/e9f6065e66bcb324360516d8f6fa8b39d29e8ac0))
* **sn:** [trans] glsl= を実装（生WebGLの lazy モジュール） ([dd36ed9](https://github.com/famibee/bluesnovel/commit/dd36ed92489df6984a2f2e6bdefd655c0b8670b8))
* **sn:** しおり（save/load）にプラグインレイヤーの中身を乗せる ([423d01f](https://github.com/famibee/bluesnovel/commit/423d01f505a794cd0baecb72331cbd4ae15712e9))
* **sn:** プラグインからのタグ追加（addTag）に対応 ([28ee7a3](https://github.com/famibee/bluesnovel/commit/28ee7a32a9c70c8f3653ea52d45ac760363f50c7))
* **sn:** プラグインレイヤ基底 PlgLayer シムを追加、3D/Live2D を bluesnovel で実機確認 ([c10ed4a](https://github.com/famibee/bluesnovel/commit/c10ed4a4cb6f4bff08bbe246ccf19fc04f4a42cf))


### Bug Fixes

* **sn:** [er]/[clear_lay]/演じ直しで走行中[tsy]を畳む ([130949c](https://github.com/famibee/bluesnovel/commit/130949c276bcf2c3db8331707bc6fe068fba165d))
* **sn:** [trans]でプラグインレイヤーの中身が裏へコピーされない不具合を修正 ([200494a](https://github.com/famibee/bluesnovel/commit/200494ab5cc233a5870327c197ba9697b4bdebc8))
* **sn:** TxtLayer.tsx mkLink()のexactOptionalPropertyTypes違反を修正 ([3639472](https://github.com/famibee/bluesnovel/commit/36394726d68267172a7512cb01992649ff95e1a0))
* **sn:** 存在しないプロジェクト指定時にタイトルとコンソールへエラーを表示 ([4bcc3a3](https://github.com/famibee/bluesnovel/commit/4bcc3a3f28ce649e59bbf7a724819631425a1e53))
* **sn:** 画像レイヤのロード中に途中経過が画面に見えてしまう不具合を修正 ([b334072](https://github.com/famibee/bluesnovel/commit/b334072899f4c19907357e38b883d1be3c488003))
* **sn:** 縦書き待ちマークの-90°回転が効かなくなっていた不具合を修正 ([3639472](https://github.com/famibee/bluesnovel/commit/36394726d68267172a7512cb01992649ff95e1a0))

## [0.4.1](https://github.com/famibee/bluesnovel/compare/v0.4.0...v0.4.1) (2026-08-25)


### Bug Fixes

* **sn:** [button]/[link]でホバー色がマウスアウトしても戻らない不具合を修正 ([8d03d7c](https://github.com/famibee/bluesnovel/commit/8d03d7cf4d1ab412b5077b4ef6bd349f796ca852))
* **sn:** [button]でtext+b_pic時、left/topの基準が文字でなく背景画像になる不具合を修正 ([a8aca3d](https://github.com/famibee/bluesnovel/commit/a8aca3dc73aa5bd5c8d8c2da58a0b133ac57d989))
* **sn:** [clear_lay]のpage省略時デフォルトをforeに修正（本家準拠） ([8ab35c3](https://github.com/famibee/bluesnovel/commit/8ab35c3338bf24ddbf8ea933ef0cd156de8af456))
* **sn:** [fg2_squat]等の相対path=移動で立ち絵の寄せ(align)が消える不具合を修正 ([f6ba145](https://github.com/famibee/bluesnovel/commit/f6ba1454e1f650cdcbddab5a1a326b530dfab952))
* **sn:** [lay]/[button]のpivot_x/pivot_y指定時にleft/topへ空白が残る不具合を修正 ([4d76a64](https://github.com/famibee/bluesnovel/commit/4d76a64e50d092e34f462fb78275f46b86f652d1))
* **sn:** 文字レイヤの既定サイズ・paddingを本家準拠へ変更 ([6c7db10](https://github.com/famibee/bluesnovel/commit/6c7db10ba6b9120df880f1c90710408402db18e1))

## [0.4.0](https://github.com/famibee/bluesnovel/compare/v0.3.4...v0.4.0) (2026-08-24)


### Features

* **sn:** 本家互換のプラグイン機構（[add_lay class=]→addLayCls）を実装 ([62f74ae](https://github.com/famibee/bluesnovel/commit/62f74aec9ed5d9d5dc689ef6f511ce717f9e0125))


### Bug Fixes

* **sn:** [button]幅省略時のfit倍率が箱と二重に掛かる不具合を修正 ([5e80647](https://github.com/famibee/bluesnovel/commit/5e806479a454802d2fbccb94c45f71a19b6cc79b))
* **sn:** sn_gallery由来の&lt;canvas id="skynovel"&gt;をdivへ自動置換 ([ab4e179](https://github.com/famibee/bluesnovel/commit/ab4e179d6a3b9e7e9e37f86dab7f377c2fb41f3b))
* **sn:** ギャラリー埋め込み時にページ全体が黒く染まる不具合を修正 ([1cb0788](https://github.com/famibee/bluesnovel/commit/1cb0788e83f482a0fb8c231701565105070c3db4))
* **sn:** プラグインレイヤーの位置属性処理とデフォルトサイズ適用を修正 ([4f249c3](https://github.com/famibee/bluesnovel/commit/4f249c398ccef92bbe70208982564156b14a8f99))

## [0.3.4](https://github.com/famibee/bluesnovel/compare/v0.3.3...v0.3.4) (2026-08-23)


### Bug Fixes

* **sn:** [lay pos=]後に[tsy left=]で動かすと古いalign_xが残り位置が半幅ぶんズレる不具合を修正 ([9398619](https://github.com/famibee/bluesnovel/commit/9398619925659d16a94198830e6f95bf391cfce4))
* **sn:** b_picボタンの文字/背景ズレとpic enabled=falseの全体表示を修正 ([4359a11](https://github.com/famibee/bluesnovel/commit/4359a111e155bb349ebcce5e9129369c2a8950db))
* **sn:** OSの「モーションを減らす」設定で[tsy]の位置移動系属性が瞬時移動になる不具合を修正 ([9398619](https://github.com/famibee/bluesnovel/commit/9398619925659d16a94198830e6f95bf391cfce4))

## [0.3.3](https://github.com/famibee/bluesnovel/compare/v0.3.2...v0.3.3) (2026-08-23)


### Bug Fixes

* **sn:** [add_lay]自身のfn/blendmode等の属性が反映されない不具合を修正 ([eb9f43b](https://github.com/famibee/bluesnovel/commit/eb9f43b24c34a83978121672af80f58df444e3ea))
* **sn:** [button]/[event]/[link]でarg省略時に&sn.eventLabelが常にundefinedになる不具合を修正 ([ea2807b](https://github.com/famibee/bluesnovel/commit/ea2807b067b04d3fcee4dae09cc77c3f86e38a6a))
* **sn:** [event key=… arg=…]でargが握りつぶされ&sn.eventArgが常に空文字列になる不具合を修正 ([2c180b8](https://github.com/famibee/bluesnovel/commit/2c180b8fcc8ff0bd797a3d4d89771e89cec649dd))
* **sn:** [rec_ch]のtextなし呼び出しで履歴メタデータが消える不具合を修正、sn_gallery全プロジェクト突き合わせ完了 ([a27e608](https://github.com/famibee/bluesnovel/commit/a27e60825acffa614ca24b63e2a5104ec42c9db1))
* **sn:** [trans]対象外レイヤ複製でvideo要素が2重化し[wv]が進まなくなる不具合を修正 ([bb998ca](https://github.com/famibee/bluesnovel/commit/bb998ca755c9ba7b845393b89665e019558c282d))
* **sn:** [wait_tsy]待機中に[button call=true]が反映されない不具合を修正 ([b9bedc6](https://github.com/famibee/bluesnovel/commit/b9bedc682f1fff3ef965c600c595a816fec2863c))
* **sn:** grpレイヤの位置未指定時に下端中央へ落とすフォールバックを追加 ([ff7df15](https://github.com/famibee/bluesnovel/commit/ff7df156f27792887d5aad55af076d4a9ab2b769))
* **sn:** mul_evの[p]中の待ちタグ7パターンを検証し、本家バグの非該当を確認 ([2cd855c](https://github.com/famibee/bluesnovel/commit/2cd855c78887018cc61b3bb42751fab04c72ca7b))
* **sn:** React DevTools拡張機能導入環境でのSysBase初期化失敗を修正 ([a4efafc](https://github.com/famibee/bluesnovel/commit/a4efafca972c16a06f3a1fb6e4225cbf60ba9e9e))
* **sn:** sn_gallery実機比較で発見したタイトル未更新・ボタン重なりを修正 ([0ac0273](https://github.com/famibee/bluesnovel/commit/0ac02730f046c4c30c92f9c69fa41594d9813a6c))
* **sn:** ギャラリー埋め込み時のステージ拡大が本家より過剰だった不具合を修正 ([ee0d8b7](https://github.com/famibee/bluesnovel/commit/ee0d8b79d9f161604a152c8887e19a4ea5fec46b))
* **sn:** スプライトシートの均等グリッド仮定を廃し実座標+clip-pathへ ([ff7df15](https://github.com/famibee/bluesnovel/commit/ff7df156f27792887d5aad55af076d4a9ab2b769))
* **sn:** 文字レイヤ既定表示・?cur=プロジェクト指定・DevTools干渉の不具合を修正 ([59787dd](https://github.com/famibee/bluesnovel/commit/59787dd35ce658cd367a729a7bff906d19e3a82a))
* **sn:** 縦書き時の[l]/[p]待ちマークの余分な回転を削除 ([ff7df15](https://github.com/famibee/bluesnovel/commit/ff7df156f27792887d5aad55af076d4a9ab2b769))
* 完了（4プロジェクト、バグ3件修正） ([897a41c](https://github.com/famibee/bluesnovel/commit/897a41cfd54fcb00099278146ff520add732755d))

## [0.3.2](https://github.com/famibee/bluesnovel/compare/v0.3.1...v0.3.2) (2026-08-20)


### Bug Fixes

* **sn:** [button]のarg属性がクリック時に&sn.eventArgへ渡らない不具合を修正 ([f879536](https://github.com/famibee/bluesnovel/commit/f879536f7e0ca070c675cecdfa9625185d21f366))
* **sn:** [button]のlabel/fn両省略と、ステージ背景色bg_color未反映を修正 ([8e87beb](https://github.com/famibee/bluesnovel/commit/8e87beba3d23497f6b13b37f9ceb028f8e370fd1))
* **sn:** [event] dom=セレクタ(コロン無し)がフレーム未読込エラーになる不具合を修正 ([7b0677c](https://github.com/famibee/bluesnovel/commit/7b0677cd6f464c0ff445f268f55ddde79ff793d0))
* **sn:** [lay] faceが[add_face]未定義名でもファイル名として使えるよう修正 ([04f23cb](https://github.com/famibee/bluesnovel/commit/04f23cb413c6b8556bcd146dcb12361838c1dbe3))
* **sn:** [lay]のstyle属性が後続の部分style指定で丸ごと消える不具合を修正 ([2ebbb1f](https://github.com/famibee/bluesnovel/commit/2ebbb1fac5abae0464ceb429e9de5d8e4afdd088))
* **sn:** sn_gallery埋め込み時にステージがwindow全体基準で拡大してしまう不具合を修正 ([b134574](https://github.com/famibee/bluesnovel/commit/b134574cd8efe2f10a08d77b9c53212d96843d67))
* **sn:** sn_gallery連携プラグイン向けにLayer/argChk_*とT_PluginInitArgを拡張 ([55e4cd3](https://github.com/famibee/bluesnovel/commit/55e4cd305a0e0c398218d1b890494a38215b459a))
* **sn:** T_RecordPlayBack_lay型をweb.tsからexport ([4053fee](https://github.com/famibee/bluesnovel/commit/4053fee90ad2508f1645c10951d515acce4497d7))
* **sn:** 文字レイヤの既定font-sizeを本家の24pxに合わせ、本文のステージ外はみ出しを解消 ([32cc952](https://github.com/famibee/bluesnovel/commit/32cc952538a9038cebc3e08b23b6baca37404f97))

## [0.3.1](https://github.com/famibee/bluesnovel/compare/v0.3.0...v0.3.1) (2026-08-20)


### Bug Fixes

* trans.e2e.tsの[trans rule=]まわりのflakyを解消 ([e769332](https://github.com/famibee/bluesnovel/commit/e76933225656c805b3b2974a52f82f55566e7924))

## [0.3.0](https://github.com/famibee/bluesnovel/compare/v0.2.2...v0.3.0) (2026-08-20)


### Features

* [jump]/[call]の派生ファイル（fn@）差分マージを実装 ([4c13fbd](https://github.com/famibee/bluesnovel/commit/4c13fbdca71de6e17d51bc54bae1fe00d7c46b8c))
* save:sn.userFnTailの代入トリガを接続 ([d0329ca](https://github.com/famibee/bluesnovel/commit/d0329ca2e4dcd0b15b2a7815cbf7d366305ef9e8))


### Bug Fixes

* label2idx()の無名ラベル探索にマクロ境界チェックを追加 ([b665e1a](https://github.com/famibee/bluesnovel/commit/b665e1a67bbc5e065c6984f339681e4e26a5ef8f))
* エンジン内部状態のconst.*再代入ガードと軽微な検証漏れを追加 ([da234fa](https://github.com/famibee/bluesnovel/commit/da234fa7c3b9d9185643f177e773d3ab28afc675))

## [0.2.2](https://github.com/famibee/bluesnovel/compare/v0.2.1...v0.2.2) (2026-08-19)


### Bug Fixes

* 無名ラベル(**after/**before)未実装とボタンのz-index漏れによる[lay float]無効化を修正 ([9c041f1](https://github.com/famibee/bluesnovel/commit/9c041f18e802eef71c297f75d6e76e8a660254b4))

## [0.2.1](https://github.com/famibee/bluesnovel/compare/v0.2.0...v0.2.1) (2026-08-19)


### Bug Fixes

* リリーステスト ([09bb7fe](https://github.com/famibee/bluesnovel/commit/09bb7feea28115026a6f5eb42d0e1f65745c8555))

## v0.2.1
- 一部最新 SKYNovel コードを導入
## v0.2.0
- いったん SKYNovel をほとんど含まないシンプルな状態へ戻す。（スクリプト末尾エラーは出てる）
## v0.1.1
- electron-store は v8.2.0 止まりで。v9.0.0・v10.0.0 で「window.」が含まれており、アプリ版でエラーになる。
	- v1.53.13 の頃にも
## v0.1.0
- Initial commit

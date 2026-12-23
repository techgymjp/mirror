## アイコン（2026-12-23 に刷新済み）
- アプリとストアのアイコンは、小さくても見やすい新しい絵に変えた。前の絵に戻さない。
- 作業を始める前に、既定ブランチの最新の状態を取り込む。古いブランチのアイコン画像で上書きしない。
- アイコンの元画像：このリポジトリでは `docs/store/icon-512.png`、`appicon/icon-only.png`、`appicon/icon-background.png`、`android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_background.png`（ストア用 512×512 と、アダプティブアイコンの背景用の1枚絵。前景 ic_launcher_foreground は透明、monochrome は使わない）。原本は techgymjp/play-publisher の `store/icons-20261223/store/mirror.png`（512×512）と `store/icons-20261223/app/mirror.png`（432×432、背景用）。アイコンやストア用の画像を作り直すときは、必ずこの元画像を使う。
- 前のアイコンの控えは、techgymjp/play-publisher の `store/icons-backup/`（ブランチ `claude/magical-albattani-2b4u6f`。main には未反映）にある。
- `tools/render_icon.py` は前の絵を描いてアイコン画像を書き出すスクリプト。実行するとアイコンが前の絵に戻るので、アイコン作りには使わない（新しい絵に合わせて直すまで）。

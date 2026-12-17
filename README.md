# TigerWorks

## Setup
```bash
npm i
npm start
```


If Tailwind styles don't apply, run `npm i -D tailwindcss postcss autoprefixer` again.

## Build
```bash
 npx -y react-scripts@5.0.1 build
```

## Images
Put your images under:
```
public/works/
  - living_renovation.jpg
  - outdoor_bbq.jpg
  - flooring_endgrain.jpg
  - lake_view.jpg
  - forest_trail.jpg
```
Replace filenames in `src/TigerWorksLanding.jsx` if you prefer different names.

画像パスは `src/siteConfig.js` の `images` に集約しています。実写真へ差し替える際は次を推奨します。

| 用途 | ファイル名 | サイズ |
|---|---|---:|
| 冒頭（日が暮れた外観）PC | `kusabana-dusk-exterior.webp` | 1890×1260 |
| 冒頭（同）スマホ・タブレット用の縦切り出し | `kusabana-dusk-exterior-mobile.webp` | 1000×1210 |
| 購入したころの外観 | `kusabana-purchase-exterior.webp` | 1600×1205 |
| 改修中の寝室 | `kusabana-renovation-work.webp` | 1200×1594 |
| 同じ寝室の現在 | `kusabana-bedroom.webp` | 1600×1067 |
| 改修中の棚 | `work2.webp` | 2000×2667 |
| 現在の造り付けの棚 | `kusabana-shelf.webp` | 1600×1067 |
| 空き家だったころのリビング | `kusabana-before-living.webp` | 1600×1205 |
| 現在のリビング | `kusabana-after-living.webp` | 1600×1067 |
| 現在の和室 | `kusabana-tatami-room.webp` | 1600×1067 |
| 床の間（大切にする3つのこと） | `kusabana-tokonoma.webp` | 1200×1334 |
| 夕暮れの庭（お問い合わせ、about.html の冒頭） | `kusabana-garden-dusk.webp` | 1575×1050 |

リビングの2枚は、棚・天井・窓が同じ位置に重なるよう `src/index.css` の `.shot-before` / `.shot-after` で位置と拡大率を合わせています（座標系は「現在」の写真の左 1476px × 1067px）。写真を差し替える場合は、この値も調整してください。

プロ撮影の写真（dusk / bedroom / shelf / tatami-room / tokonoma / garden）は、元データを sRGB に変換してから `cwebp -metadata none` で書き出しています（EXIF・GPS なし）。冒頭の写真を差し替える場合は `public/index.html` の preload も合わせてください。

公開前に、各写真が指定用途と一致すること、および写り込んだ人物・所有物の掲載許諾を確認してください。

## Public settings

`src/siteConfig.js` で料金表示（`pricingVisible`）、運営管理サービスの状態（`managementServiceStatus`）、返信目安、GoogleフォームURLを変更できます。登録完了を確認するまでは `managementServiceStatus: "preparing"` を維持してください。

## Google Form
If the short URL doesn't embed, open your Google Form → **Send** → `<>` (Embed) and copy the URL like:
`https://docs.google.com/forms/d/e/.../viewform?embedded=true`

Then replace the `iframe src` in `src/TigerWorksLanding.jsx`.

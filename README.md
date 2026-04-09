# AkiraAkito Portfolio

AkiraAkitoさんのフォトグラファーポートフォリオです。React + Vite 構成で、Cloudflare Pages に無料公開しやすい形にしてあります。

## できること
- Cloudflare Pages で無料公開
- Vercel でも公開可能
- あとから作品画像を差し替えやすい構成
- X / Instagram / Cos.Guide へのリンク済み

## ローカル確認

```bash
npm install
npm run dev
```

## 本番ビルド

```bash
npm run build
```

出力先は `dist` です。

## Cloudflare Pages で公開する手順

1. このフォルダ一式を GitHub の新しいリポジトリにアップロード
2. Cloudflare にログイン
3. **Workers & Pages** を開く
4. **Create application** → **Pages** → **Connect to Git**
5. GitHub を連携して、このリポジトリを選ぶ
6. Build 設定を以下にする

```txt
Framework preset: Vite
Build command: npm run build
Build output directory: dist
```

7. Deploy を押す
8. `*.pages.dev` のURLが発行されたら共有する

## Vercel で公開する手順

1. GitHub にこのフォルダ一式をアップロード
2. Vercel にログイン
3. `Add New Project` から GitHub リポジトリを選択
4. Framework Preset は `Vite`
5. Build Command は `npm run build`、Output Directory は `dist`
6. Deploy を押す

## 画像差し替え

あとから画像を差し込む場合は、`public` フォルダを作って画像を置き、`src/App.jsx` 内のプレースホルダーを差し替えてください。

例:
- `public/profile.jpg`
- `public/main-visual.jpg`
- `public/works/cosplay-01.jpg`

## お問い合わせフォームについて

現在のフォームは見た目のみです。公開時はフォームサービスと接続してください。

候補:
- Formspree
- Basin
- Tally + メール連携
- Google Forms への誘導

## 補足

この環境では依存パッケージの取得を実行していないため、こちらでビルド結果の生成までは行っていません。`npm install` と `npm run build` は、公開前にご自身のPCまたはデプロイ先で実行してください。


## 今回の作品一覧画像について

このZIPでは、作品一覧用に以下のファイルを `public` フォルダへ入れてあります。

- `selected-works-01.svg`
- `selected-works-02.svg`

いまは差し替え用の仮画像です。今回送っていただいた2枚のコラージュを使う場合は、
同じ場所に次の名前で置き換えてください。

- `public/selected-works-01.png`
- `public/selected-works-02.png`

その場合は `src/App.jsx` の `image` をそれぞれ `.png` に変えるだけで反映できます。

# hagifes

2004年ごろの個人サイトをイメージしたイベントLPです。
スマホ向けの最大400px幅で、PCでは中央に表示します。

## 技術構成

HTML・CSS・JavaScriptのみ。依存パッケージ、ビルド、外部フォントは不要です。
本文はJavaScriptが無効でも表示できます。
カウンターはブラウザ内の訪問回数です。サイト全体のアクセス数ではありません。
相互リンク風のバナーは装飾で、リンク先との提携を示しません。

## ローカルで表示

Node.js 22以上を使用し、リポジトリのルートで実行します。
パッケージのインストールは不要です。

```sh
npm run dev
```

ブラウザで http://127.0.0.1:8000 を開きます。
終了する場合は Ctrl+C を押します。

## Cloudflare Pagesへ公開

Wranglerで公開する場合は、次の順に実行します。初回はプロジェクトの作成案内に従います。

```sh
npx wrangler login
npx wrangler pages deploy public --project-name hagifes
```

最も手軽なのは、CloudflareのダッシュボードからのDirect Uploadです。

1. Workers & Pagesから、新しいPagesプロジェクトのDirect Uploadを選びます。
2. プロジェクト名を `hagifes` にします。使用済みの場合は別の名前にします。
3. `public` フォルダをアップロードし、Deploy siteを実行します。
4. ダッシュボードに表示された `*.pages.dev` のURLで表示を確認します。

Git連携で自動公開する場合は、このリポジトリをGitHubにpushしてからPagesに接続します。

| 設定 | 値 |
| --- | --- |
| Framework preset | None |
| Production branch | GitHubにpushしたブランチ |
| Build command | `exit 0` |
| Build output directory | `public` |

Direct UploadとGit連携は作成後に切り替えられないため、自動公開したい場合は最初からGit連携を選びます。

公式手順: [Static HTML](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)、[Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## 内容を変更

- イベント内容・参加申し込み先: `public/index.html`
- 見た目: `public/style.css`
- 訪問カウンター・音楽おみくじ: `public/script.js`

イベントの年は、作成時点の2026年として記載しています（2026年10月31日は土曜日）。
参加申し込み先は未指定のため、主催者に声をかける案内を掲載しています。

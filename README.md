# 逆転じゃんけん — TanStack/React 19版

`MAA39/20260512-gs-kadai01-janken-court` の単一HTMLゲームを、TanStack Router + React 19 + Tailwind v4 + Vitest に移植したもの。学習用。

## 構成

- **TanStack Router**：ファイルベースルーティング（`/`, `/game`, `/janken`, `/result`）+ `validateSearch` + `beforeLoad` でのフェーズ整合性ガード
- **状態管理**：`useSyncExternalStore` + 外部ストア + reducer パターン
- **Discriminated Union**：`PersuasionResult` で不可能状態を型レベルで排除
- **Vitest**：reducer / judge / decide の純粋関数を単体テスト

## ローカル起動

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build  # 出力: dist/
```

## デプロイ

Cloudflare Pages。SPAフォールバックは `public/_redirects` で設定済み（`/janken` 直叩きにも対応）。

## 関連リポジトリ

- 提出用（素のHTML/JS版）: https://github.com/MAA39/20260512-gs-kadai01-janken-court

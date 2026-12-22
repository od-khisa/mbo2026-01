# MCP Inspector 検証手順

## 前提

- Node.js 22以上
- npm
- weather-mcpのルートディレクトリで操作すること

## 起動

```bash
npm install
npx @modelcontextprotocol/inspector@latest node src/server.js
```

または、登録済みスクリプトを使用する。

```bash
npm run inspector
```

InspectorのURLがターミナルに表示されたら、ブラウザで開く。

## 確認手順

1. Inspectorで`Connect`を実行する。
2. `Tools`を開き、`get_weather`が表示されることを確認する。
3. `location`に`Tokyo`を入力して実行する。
4. 結果に`location`、`weather`、`temperature`が含まれることを確認する。
5. `location`を空にして実行し、入力エラーになることを確認する。
6. 存在しない場所を入力し、`Location not found`になることを確認する。

## モックの検証

Inspectorから直接プロバイダを選択する入力は現在のツール仕様に含めていないため、モックはテストで検証する。

```bash
npm test
```

モックの代表データは`src/mock/weather.json`に定義されている。

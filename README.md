# weather-mcp

MCP（Model Context Protocol）の学習用に作成した、場所から天気情報を取得するNode.jsサーバです。MCP SDKのstdio transportで動作し、`get_weather`ツールを提供します。

## 使用技術

- Node.js 22以上
- `@modelcontextprotocol/server`
- Zod
- Jest
- Open-Meteo API

## セットアップ

```bash
npm install
```

## 起動方法

MCPクライアントから起動する場合:

```bash
npm start
```

このサーバはstdio専用です。起動ログは標準エラー出力へ出力し、MCP通信は標準入出力で行います。

## MCP Inspectorで確認

```bash
npm run inspector
```

または次のコマンドを実行します。

```bash
npx @modelcontextprotocol/inspector@latest node src/server.js
```

Inspectorで接続後、`Tools`から`get_weather`を選び、`location`に`Tokyo`を入力して実行します。

詳細は[docs/inspector.md](docs/inspector.md)を参照してください。

## ツール仕様

### `get_weather`

入力:

```json
{
  "location": "Tokyo"
}
```

出力:

```json
{
  "location": "Tokyo",
  "weather": "Cloudy",
  "temperature": 21
}
```

天気と気温は外部のOpen-Meteo APIから取得します。外部APIを利用できない単体テストでは、`src/mock/weather.json`のモックデータを使用します。

## エラー例

場所が未指定の場合:

```text
location is required
```

存在しない場所の場合:

```text
Location not found
```

## テスト

```bash
npm test
```

## VS Code Copilot Agent連携

`.vscode/mcp.json`にweather-mcpをstdioサーバとして登録済みです。VS Codeでワークスペースを開き、Copilot ChatをAgentモードで使用すると`get_weather`を呼び出せます。

### 動作確認手順

1. VS Codeで`Ctrl+Shift+P`を押し、`MCP: List Servers`を実行する。
2. `weather-mcp`を選択し、`Start Server`を実行する。
3. Copilot Chatを`Agent`モードに変更する。
4. チャットに「東京の天気は」と入力してEnterを押す。
5. 確認ダイアログが表示されたら`Allow in this session`を押す。
6. weather-mcpが呼び出され、東京の天気情報が回答されることを確認する。

詳細は[docs/vscode-copilot.md](docs/vscode-copilot.md)を参照してください。

## 設計

構成、ツール仕様、エラー設計、認可境界については[docs/design.md](docs/design.md)を参照してください。

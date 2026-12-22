# weather-mcp 設計書

## 1. 目的

場所を入力として受け取り、天気情報を返すMCPサーバをNode.jsで構築する。モックデータと外部APIを差し替え可能にし、MCPツール連携の設計・実装・検証方法を学習できる構成とする。

## 2. システム構成

```text
MCPクライアント
  |
  | stdio / JSON-RPC
  v
src/server.js
  | registerTool: get_weather
  v
src/handlers/weather.js
  v
src/services/weatherService.js
  |-- mockWeatherProvider.js -> src/mock/weather.json
  `-- apiWeatherProvider.js -> Open-Meteo Geocoding API / Forecast API
```

## 3. MCPツール仕様

### `get_weather`

| 項目 | 内容 |
| --- | --- |
| 入力 | `location: string` |
| 例 | `Tokyo` |
| 出力 | `location`, `weather`, `temperature` |
| 通信 | stdio |
| 認証境界 | ローカルプロセスとして起動し、外部HTTPポートを公開しない |

`src/server.js`ではMCP SDKの`McpServer`にツールを登録する。MCPクライアントから受け取った入力はZodスキーマで検証し、ハンドラとサービス層を経由してプロバイダを呼び出す。

## 4. エラー仕様

- `location`が空の場合: `location is required`
- 検索結果が存在しない場合: `Location not found`
- 外部APIが失敗した場合: `Geocoding API request failed` または `Weather API request failed`

MCPツール実行時はエラー内容をテキストとして返し、`isError: true`を設定する。

## 5. プロバイダ切り替え

サービス層は`mock`と`api`をサポートする。現在のMCPツールは外部APIを既定値として使用する。単体テストや通信できない環境では、ハンドラから`mock`を明示してモックデータを使用する。

## 6. 簡易認可と運用境界

本サーバはstdio transport専用で、HTTPポートを開かない。MCPクライアントが起動したローカルプロセスだけが通信できるため、ローカル業務ツール向けの最小限の認可境界として扱う。共有ネットワークから直接呼び出す場合は、stdioの外側に認証付きゲートウェイを追加する必要がある。

## 7. テスト方針

- `weatherService.test.js`: モックプロバイダの正常系・未登録地点
- `weatherHandler.test.js`: 入力必須チェック・モック経由の正常系
- Inspector: 実際のMCPツール一覧取得と`get_weather`実行
- VS Code Copilot Agent: `.vscode/mcp.json`経由のツール検出と呼び出し

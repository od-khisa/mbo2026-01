# VS Code Copilot Agent連携手順

## 設定

プロジェクトの`.vscode/mcp.json`に、weather-mcpをstdioサーバとして登録している。

```json
{
  "servers": {
    "weather-mcp": {
      "type": "stdio",
      "command": "node",
      "args": [
        "${workspaceFolder}/src/server.js"
      ]
    }
  }
}
```

## 確認手順

1. VS Codeでweather-mcpのフォルダを開く。
2. Copilot ChatをAgentモードで開く。
3. MCPツール一覧に`get_weather`が表示されることを確認する。
4. `東京の天気を調べて`などと入力する。
5. Agentが`get_weather`を呼び出し、結果を回答に反映することを確認する。

## トラブルシューティング

- `node`が見つからない場合は、Node.jsをインストールし、VS Codeを再起動する。
- ツールが表示されない場合は、`.vscode/mcp.json`のJSON形式と`src/server.js`のパスを確認する。
- API接続エラーの場合は、Inspectorで先に接続し、Open-Meteo APIへの通信可否を確認する。

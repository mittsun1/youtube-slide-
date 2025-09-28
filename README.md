# スライド作成エージェント

このプロジェクトは、Dify AIエージェントとGoogle Apps Scriptを使用してスライドを自動生成するシステムです。

## 構成

- `dify/`: Dify AIエージェントの設定ファイル
  - `スライド作成エージェント.yml`: Difyワークフローの設定
- `gas/`: Google Apps Script関連ファイル
  - `コード.js`: スライド生成のメインロジック
  - `appsscript.json`: GASプロジェクトの設定

## セットアップ

### 1. Google Apps Script の設定

1. Google Apps Scriptで新しいプロジェクトを作成
2. `gas/コード.js` の内容をコピー&ペースト
3. Webアプリとしてデプロイ
4. 生成されたWebアプリURLをメモ

### 2. Dify の設定

1. Difyで新しいワークフローを作成
2. `dify/スライド作成エージェント.yml` をインポート
3. HTTPリクエストノードのURLを実際のWebアプリURLに変更
   - 現在は `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` となっているプレースホルダーを置換
4. 環境変数 `GAS_API_KEY` を設定（オプション）

### 3. API認証（オプション）

セキュリティを強化したい場合：
1. Google Apps Scriptのプロパティで `API_KEY` を設定
2. Difyの環境変数 `GAS_API_KEY` に同じ値を設定

## 使用方法

Difyエージェントに対してスライド作成を依頼すると、自動的にGoogle Slidesが生成されます。

## 注意事項

- 機密情報（APIキー、WebアプリURL等）は環境変数で管理してください
- 本リポジトリには機密情報を含めないよう注意してください
- `.clasp.json`ファイル（Google Apps ScriptプロジェクトID含む）は`.gitignore`で除外済み
- ローカルで開発する際は、自分の`.clasp.json`ファイルを作成してください

## 除外されるファイル

以下のファイルは機密情報を含むため、リポジトリには含まれません：
- `.clasp.json` - Google Apps ScriptプロジェクトID
- `.env*` - 環境変数ファイル

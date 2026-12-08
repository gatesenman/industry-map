# 産業地図

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

企業と関係の世界産業チェーン地図。本機データの更新に対応し

**3.3.0** · 世界の産業チェーン地図。データ版 v3.3：228 社と 618 の関係。デスクトップアプリは相場と関係をローカルで更新でき、オフライン基準を同梱します。

- Web アプリ（React + Vite + TypeScript）と Electron デスクトップアプリ。
- 同梱の v3.3 基準データはオフラインで使えます。組み込みデータセットを復元できます。
- ローカルの自動更新（既定は毎日）：相場、為替、SEC、GLEIF、Wikidata、マクロと貿易のソースのあと、時価総額 / 売上を再計算します。
- 関係の成長：米上場 / ADR の年次報告を走査し、新しい辺をレビュー用に標示し、既存の高信頼関係はそのまま残します。

- ウェブ：React 19 + Vite 8 + TypeScript（`industry-map`）
- デスクトップ：Electron（`desktop`）
- 任意の Python データスクリプト（`industry-map/data`）

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

Web アプリ：

```bash
cd industry-map
npm install
npm run build
```
デスクトップ：Web 構築を `desktop/web` にコピーしてから：

```bash
cd desktop
npm install
npx electron .          # デバッグは IM_NOAUTO=1
```
Windows ではローカルデータは `%APPDATA%\全球产业链地图\industry-data\` にあります。`README-构建说明.md` と `使用说明.txt` を参照してください。

- [構築説明](README-构建说明.md)
- [使用説明](使用说明.txt)

## スクリーンショット

![産業の概要（v1.4）](docs/screenshots/v14-overview.png)

*産業の概要（v1.4）*

![Apple を中心とした関係ネットワーク（v1.9）](docs/screenshots/v19-network.png)

*Apple を中心とした関係ネットワーク（v1.9）*

![会社テーブル表示（v1.4）](docs/screenshots/v14-table.png)

*会社テーブル表示（v1.4）*

## 機能

- Web アプリ（React + Vite + TypeScript）と Electron デスクトップアプリ。
- 同梱の v3.3 ベースラインデータはオフラインで使えます。組み込みデータセットを復元できます。
- ローカルの自動更新（既定は毎日）：相場、為替、SEC、GLEIF、Wikidata、マクロと貿易のソースのあと、時価総額 / 売上を再計算します。
- 関係の成長：米上場 / ADR の年次報告を走査し、新しい辺をレビュー用に標示し、既存の高信頼関係はそのまま残します。

## 動作環境

- ウェブ：React 19 + Vite 8 + TypeScript（`industry-map`）
- デスクトップ：Electron（`desktop`）
- 任意の Python データスクリプト（`industry-map/data`）

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

Web アプリ：

```bash
cd industry-map
npm install
npm run build
```
デスクトップ：Web 構築を `desktop/web` にコピーしてから：

```bash
cd desktop
npm install
npx electron .          # デバッグは IM_NOAUTO=1
```
Windows ではローカルデータは `%APPDATA%\全球产业链地图\industry-data\` にあります。`README-构建说明.md` と `使用说明.txt` を参照してください。

## 技術スタック

- ウェブ：React 19 + Vite 8 + TypeScript（industry-map）
- デスクトップ：Electron（desktop）
- 任意の Python データスクリプト（industry-map/data）

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/industry-map/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/industry-map/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）


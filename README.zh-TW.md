# 全球產業鏈地圖

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

全球產業鏈地圖 — 公司與供應鏈關係地圖（可本機更新資料）

**3.3.0** · 全球產業鏈關係地圖。資料版本 v3.3：228 家公司、618 條關係。桌面程序可在本機自動更新行情與關係，斷網也能使用內建基線。

- 網頁版（React + Vite + TypeScript）與 Electron 桌面版。
- 內建 v3.3 基線資料，斷網可用；可「還原內建資料」。
- 本機自動更新（預設每天檢查）：行情、匯率、SEC、GLEIF、Wikidata、宏觀與貿易等來源，並重算市值 / 營收。
- 關係自動生長：掃描美股 / ADR 年報抽取關係，標記爲待覆核，不改寫已有高置信度關係。

- 網頁：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可選 Python 資料腳本（`industry-map/data`）

源碼在倉庫根目錄。本倉庫不包含安裝包。

網頁版：

```bash
cd industry-map
npm install
npm run build
```
桌面版：將網頁構建結果放到 `desktop/web` 後：

```bash
cd desktop
npm install
npx electron .          # 偵錯可用 IM_NOAUTO=1
```
本機資料目錄（Windows）爲 `%APPDATA%\全球產業鏈地圖\industry-data\`。詳見 `README-構建說明.md` 與 `使用說明.txt`。

- [構建說明](README-构建说明.md)
- [使用說明](使用说明.txt)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 介面截圖

![產業總覽（v1.4）](docs/screenshots/v14-overview.png)

*產業總覽（v1.4）*

![以蘋果爲中心的關係網路圖（v1.9）](docs/screenshots/v19-network.png)

*以蘋果爲中心的關係網路圖（v1.9）*

![公司表視圖（v1.4）](docs/screenshots/v14-table.png)

*公司表視圖（v1.4）*

## 功能特色

- 網頁版（React + Vite + TypeScript）與 Electron 桌面版。
- 內建 v3.3 基線資料，斷網可用；可「還原內建資料」。
- 本機自動更新（預設每天檢查）：行情、匯率、SEC、GLEIF、Wikidata、宏觀與貿易等來源，並重算市值 / 營收。
- 關係自動生長：掃描美股 / ADR 年報抽取關係，標記爲待覆核，不改寫已有高置信度關係。

## 執行環境

- 網頁：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可選 Python 資料腳本（`industry-map/data`）

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

網頁版：

```bash
cd industry-map
npm install
npm run build
```
桌面版：將網頁構建結果放到 `desktop/web` 後：

```bash
cd desktop
npm install
npx electron .          # 偵錯可用 IM_NOAUTO=1
```
本機資料目錄（Windows）爲 `%APPDATA%\全球產業鏈地圖\industry-data\`。詳見 `README-構建說明.md` 與 `使用說明.txt`。

## 技術棧

- 網頁：React 19 + Vite 8 + TypeScript（industry-map）
- 桌面：Electron（desktop）
- 可選 Python 資料腳本（industry-map/data）

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/industry-map/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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


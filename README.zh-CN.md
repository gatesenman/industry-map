# 全球产业链地图

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

全球产业链地图 — 公司与供应链关系地图（可本机更新数据）

**3.3.0** · 全球产业链关系地图。数据版本 v3.3：228 家公司、618 条关系。桌面程序可在本机自动更新行情与关系，断网也能使用内置基线。

- 网页版（React + Vite + TypeScript）与 Electron 桌面版。
- 内置 v3.3 基线数据，断网可用；可「恢复内置数据」。
- 本机自动更新（默认每天检查）：行情、汇率、SEC、GLEIF、Wikidata、宏观与贸易等来源，并重算市值 / 营收。
- 关系自动生长：扫描美股 / ADR 年报抽取关系，标记为待复核，不改写已有高置信度关系。

- 网页：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可选 Python 数据脚本（`industry-map/data`）

源码在仓库根目录。本仓库不包含安装包。

网页版：

```bash
cd industry-map
npm install
npm run build
```
桌面版：将网页构建结果放到 `desktop/web` 后：

```bash
cd desktop
npm install
npx electron .          # 调试可用 IM_NOAUTO=1
```
本机数据目录（Windows）为 `%APPDATA%\全球产业链地图\industry-data\`。详见 `README-构建说明.md` 与 `使用说明.txt`。

- [构建说明](README-构建说明.md)
- [使用说明](使用说明.txt)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 界面截图

![产业总览（v1.4）](docs/screenshots/v14-overview.png)

*产业总览（v1.4）*

![以苹果为中心的关系网络图（v1.9）](docs/screenshots/v19-network.png)

*以苹果为中心的关系网络图（v1.9）*

![公司表视图（v1.4）](docs/screenshots/v14-table.png)

*公司表视图（v1.4）*

## 功能特性

- 网页版（React + Vite + TypeScript）与 Electron 桌面版。
- 内置 v3.3 基线数据，断网可用；可「恢复内置数据」。
- 本机自动更新（默认每天检查）：行情、汇率、SEC、GLEIF、Wikidata、宏观与贸易等来源，并重算市值 / 营收。
- 关系自动生长：扫描美股 / ADR 年报抽取关系，标记为待复核，不改写已有高置信度关系。

## 运行环境

- 网页：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可选 Python 数据脚本（`industry-map/data`）

## 安装

源码在仓库根目录。本仓库不包含安装包。

网页版：

```bash
cd industry-map
npm install
npm run build
```
桌面版：将网页构建结果放到 `desktop/web` 后：

```bash
cd desktop
npm install
npx electron .          # 调试可用 IM_NOAUTO=1
```
本机数据目录（Windows）为 `%APPDATA%\全球产业链地图\industry-data\`。详见 `README-构建说明.md` 与 `使用说明.txt`。

## 技术栈

- 网页：React 19 + Vite 8 + TypeScript（industry-map）
- 桌面：Electron（desktop）
- 可选 Python 数据脚本（industry-map/data）

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/industry-map/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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


# 全球产业链地图

**3.3.0** · 全球产业链关系地图。数据版本 v3.3：228 家公司、618 条关系。桌面程序可在本机自动更新行情与关系，断网也能使用内置基线。

## 功能特性

- 网页版（React + Vite + TypeScript）与 Electron 桌面版。
- 内置 v3.3 基线数据，断网可用；可「恢复内置数据」。
- 本机自动更新（默认每天检查）：行情、汇率、SEC、GLEIF、Wikidata、宏观与贸易等来源，并重算市值 / 营收。
- 关系自动生长：扫描美股 / ADR 年报抽取关系，标记为待复核，不改写已有高置信度关系。

## 下载

本仓库目前没有已发布的 GitHub Release 安装包。请从源码运行。GitHub 自动生成的 Source code zip/tar 不算安装包。

## 界面截图

以下两张是开发机上已有的真实产品窗口截图。状态栏显示 **微图-v1.8 正式版 2026-10-22 00:32 UTC**，不是正文里的 3.3.0，也不是 Windows 安装后截取。画面中的公司与行情来自公开市场数据（例如苹果、隆基绿能）。

![产业总览](docs/screenshots/01-workbench.png)

![半导体关系网络（苹果）](docs/screenshots/02-main-or-result.png)

## 技术栈

- 网页：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可选 Python 数据脚本（`industry-map/data`）

## 从源码运行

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

## 文档

- [构建说明](README-构建说明.md)
- [使用说明](使用说明.txt)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 许可证

本仓库尚未附带 LICENSE 文件，许可证未指定。

---

## English

# Industry Map

**3.3.0** · A global industry-chain map. Data version v3.3: 228 companies and 618 relations. The desktop app can update quotes and relations locally, and ships an offline baseline.

## Features

- A web app (React + Vite + TypeScript) and an Electron desktop app.
- Bundled v3.3 baseline data works offline; you can restore the built-in dataset.
- Local auto-update (daily by default): quotes, FX, SEC, GLEIF, Wikidata, macro and trade sources, then recalculated market cap / revenue.
- Relation growth: scan US-listed / ADR annual reports, mark new edges for review, and leave existing high-confidence relations untouched.

## Downloads

This repository has no published GitHub Release installer. Run it from source. The automatic Source code zip/tar from GitHub is not an installer.

### Screenshots

These two images are real product-window captures already present on the development machine. The status bar shows **Weitu v1.8 official, 2026-10-22 00:32 UTC**, not the 3.3.0 version in the text above, and they were not taken after a Windows install. Company and quote data in the frames are public-market data (for example Apple and LONGi).

![Industry overview](docs/screenshots/01-workbench.png)

![Semiconductor relationship network (Apple)](docs/screenshots/02-main-or-result.png)

## Tech stack

- 网页：React 19 + Vite 8 + TypeScript（`industry-map`）
- 桌面：Electron（`desktop`）
- 可选 Python 数据脚本（`industry-map/data`）

## Getting started

Source is at the repository root. This repository does not include installers.

Web app:

```bash
cd industry-map
npm install
npm run build
```
Desktop: copy the web build into `desktop/web`, then:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 for debug
```
On Windows, local data lives in `%APPDATA%\全球产业链地图\industry-data\`. See `README-构建说明.md` and `使用说明.txt`.

## Documentation

- [构建说明](README-构建说明.md)
- [使用说明](使用说明.txt)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

No LICENSE file is included in this repository; the license is unspecified.

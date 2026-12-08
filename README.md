# Industry Map

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Global industry-chain map of companies and relations, with local data updates

**3.3.0** · A global industry-chain map. Data version v3.3: 228 companies and 618 relations. The desktop app can update quotes and relations locally, and ships an offline baseline.

- A web app (React + Vite + TypeScript) and an Electron desktop app.
- Bundled v3.3 baseline data works offline; you can restore the built-in dataset.
- Local auto-update (daily by default): quotes, FX, SEC, GLEIF, Wikidata, macro and trade sources, then recalculated market cap / revenue.
- Relation growth: scan US-listed / ADR annual reports, mark new edges for review, and leave existing high-confidence relations untouched.

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Desktop: Electron (`desktop`)
- Optional Python data scripts (`industry-map/data`)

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

- [Build notes](README-构建说明.md)
- [Usage notes](使用说明.txt)

## Screenshots

![Industry overview (v1.4)](docs/screenshots/v14-overview.png)

*Industry overview (v1.4)*

![Relationship network centered on Apple (v1.9)](docs/screenshots/v19-network.png)

*Relationship network centered on Apple (v1.9)*

![Company table view (v1.4)](docs/screenshots/v14-table.png)

*Company table view (v1.4)*

## Features

- A web app (React + Vite + TypeScript) and an Electron desktop app.
- Bundled v3.3 baseline data works offline; you can restore the built-in dataset.
- Local auto-update (daily by default): quotes, FX, SEC, GLEIF, Wikidata, macro and trade sources, then recalculated market cap / revenue.
- Relation growth: scan US-listed / ADR annual reports, mark new edges for review, and leave existing high-confidence relations untouched.

## Requirements

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Desktop: Electron (`desktop`)
- Optional Python data scripts (`industry-map/data`)

## Installation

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

## Tech stack

- Web: React 19 + Vite 8 + TypeScript (industry-map)
- Desktop: Electron (desktop)
- Optional Python data scripts (industry-map/data)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/industry-map/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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


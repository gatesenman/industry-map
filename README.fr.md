# Carte industrielle

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Carte mondiale des chaînes industrielles d'entreprises et de relations, avec des mises à jour de données locales

**3.3.0** · Une carte mondiale des chaînes industrielles. Version des données v3.3 : 228 entreprises et 618 relations. L'application de bureau peut mettre à jour cours et relations en local et fournit une base hors ligne.

- Une application web (React + Vite + TypeScript) et une application de bureau Electron.
- Les données de base v3.3 fournies fonctionnent hors ligne ; vous pouvez restaurer le jeu intégré.
- Mise à jour automatique locale (quotidienne par défaut) : cours, changes, SEC, GLEIF, Wikidata, sources macro et commerciales, puis capitalisation / chiffre d'affaires recalculés.
- Croissance des relations : parcourir les rapports annuels des sociétés cotées aux États-Unis / ADR, marquer les nouvelles arêtes à relire et laisser intactes les relations existantes de haute confiance.

- Web : React 19 + Vite 8 + TypeScript (`industry-map`)
- Bureau : Electron (`desktop`)
- Scripts de données Python facultatifs (`industry-map/data`)

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

Application web :

```bash
cd industry-map
npm install
npm run build
```
Bureau : copiez la construction web dans `desktop/web`, puis :

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 pour le débogage
```
Sous Windows, les données locales vivent dans `%APPDATA%\全球产业链地图\industry-data\`. Voir `README-构建说明.md` et `使用说明.txt`.

- [Notes de construction](README-构建说明.md)
- [Instructions d'utilisation](使用说明.txt)

## Captures d'écran

![Vue d’ensemble des industries (v1.4)](docs/screenshots/v14-overview.png)

*Vue d’ensemble des industries (v1.4)*

![Réseau de relations centré sur Apple (v1.9)](docs/screenshots/v19-network.png)

*Réseau de relations centré sur Apple (v1.9)*

![Vue tableau des entreprises (v1.4)](docs/screenshots/v14-table.png)

*Vue tableau des entreprises (v1.4)*

## Fonctionnalités

- Une application Web (React + Vite + TypeScript) et une application bureau Electron.
- Les données de référence v3.3 fournies fonctionnent hors ligne ; vous pouvez restaurer le jeu intégré.
- Mise à jour automatique locale (quotidienne par défaut) : cours, changes, SEC, GLEIF, Wikidata, sources macro et commerciales, puis capitalisation / chiffre d'affaires recalculés.
- Croissance des relations : parcourir les rapports annuels des sociétés cotées aux États-Unis / ADR, marquer les nouvelles arêtes à relire et laisser intactes les relations existantes de haute confiance.

## Prérequis

- Web : React 19 + Vite 8 + TypeScript (`industry-map`)
- Bureau : Electron (`desktop`)
- Scripts de données Python facultatifs (`industry-map/data`)

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

Application web :

```bash
cd industry-map
npm install
npm run build
```
Bureau : copiez la construction web dans `desktop/web`, puis :

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 pour le débogage
```
Sous Windows, les données locales vivent dans `%APPDATA%\全球产业链地图\industry-data\`. Voir `README-构建说明.md` et `使用说明.txt`.

## Pile technique

- Web : React 19 + Vite 8 + TypeScript (industry-map)
- Bureau : Electron (desktop)
- Scripts de données Python facultatifs (industry-map/data)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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


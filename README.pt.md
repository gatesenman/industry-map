# Mapa industrial

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Mapa mundial de cadeias industriais de empresas e relações, com atualizações de dados locais

**3.3.0** · Um mapa mundial de cadeias industriais. Versão de dados v3.3: 228 empresas e 618 relações. A aplicação de ambiente de trabalho pode atualizar cotações e relações localmente e inclui uma base sem ligação.

- Uma aplicação web (React + Vite + TypeScript) e uma aplicação de ambiente de trabalho Electron.
- Os dados de base v3.3 incluídos funcionam sem ligação; pode restaurar o conjunto integrado.
- Atualização automática local (diária por predefinição): cotações, câmbio, SEC, GLEIF, Wikidata, fontes macro e comerciais, depois capitalização / receitas recalculadas.
- Crescimento de relações: percorrer relatórios anuais de cotadas nos EUA / ADR, marcar arestas novas para revisão e deixar intactas as relações existentes de alta confiança.

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Ambiente de trabalho: Electron (`desktop`)
- Scripts de dados Python opcionais (`industry-map/data`)

O código está na raiz do repositório. Este repositório não inclui instaladores.

Aplicação web:

```bash
cd industry-map
npm install
npm run build
```
Ambiente de trabalho: copie a compilação web para `desktop/web` e depois:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 para depuração
```
No Windows, os dados locais vivem em `%APPDATA%\全球产业链地图\industry-data\`. Ver `README-构建说明.md` e `使用说明.txt`.

- [Notas de compilação](README-构建说明.md)
- [Instruções de utilização](使用说明.txt)

## Capturas de ecrã

![Visão geral das indústrias (v1.4)](docs/screenshots/v14-overview.png)

*Visão geral das indústrias (v1.4)*

![Rede de relações centrada na Apple (v1.9)](docs/screenshots/v19-network.png)

*Rede de relações centrada na Apple (v1.9)*

![Vista de tabela de empresas (v1.4)](docs/screenshots/v14-table.png)

*Vista de tabela de empresas (v1.4)*

## Funcionalidades

- Uma aplicação Web (React + Vite + TypeScript) e uma aplicação de ambiente de trabalho Electron.
- Os dados de referência v3.3 incluídos funcionam offline; pode restaurar o conjunto integrado.
- Atualização automática local (diária por predefinição): cotações, câmbio, SEC, GLEIF, Wikidata, fontes macro e comerciais, depois capitalização / receitas recalculadas.
- Crescimento de relações: percorrer relatórios anuais de cotadas nos EUA / ADR, marcar arestas novas para revisão e deixar intactas as relações existentes de alta confiança.

## Requisitos

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Ambiente de trabalho: Electron (`desktop`)
- Scripts de dados Python opcionais (`industry-map/data`)

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

Aplicação web:

```bash
cd industry-map
npm install
npm run build
```
Ambiente de trabalho: copie a compilação web para `desktop/web` e depois:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 para depuração
```
No Windows, os dados locais vivem em `%APPDATA%\全球产业链地图\industry-data\`. Ver `README-构建说明.md` e `使用说明.txt`.

## Stack tecnológica

- Web: React 19 + Vite 8 + TypeScript (industry-map)
- Ambiente de trabalho: Electron (desktop)
- Scripts de dados Python opcionais (industry-map/data)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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


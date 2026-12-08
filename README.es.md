# Mapa industrial

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Mapa mundial de cadenas industriales de empresas y relaciones, con actualizaciones de datos locales

**3.3.0** · Un mapa mundial de cadenas industriales. Versión de datos v3.3: 228 empresas y 618 relaciones. La aplicación de escritorio puede actualizar cotizaciones y relaciones en local y trae una base sin conexión.

- Una aplicación web (React + Vite + TypeScript) y una aplicación de escritorio Electron.
- Los datos de base v3.3 incluidos funcionan sin conexión; puede restaurar el conjunto integrado.
- Actualización automática local (diaria por defecto): cotizaciones, divisas, SEC, GLEIF, Wikidata, fuentes macro y comerciales, luego capitalización / ingresos recalculados.
- Crecimiento de relaciones: examinar informes anuales de cotizadas en EE. UU. / ADR, marcar aristas nuevas para revisión y dejar intactas las relaciones existentes de alta confianza.

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Escritorio: Electron (`desktop`)
- Scripts de datos Python opcionales (`industry-map/data`)

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

Aplicación web:

```bash
cd industry-map
npm install
npm run build
```
Escritorio: copie la compilación web en `desktop/web` y luego:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 para depurar
```
En Windows, los datos locales viven en `%APPDATA%\全球产业链地图\industry-data\`. Véase `README-构建说明.md` y `使用说明.txt`.

- [Notas de compilación](README-构建说明.md)
- [Instrucciones de uso](使用说明.txt)

## Capturas de pantalla

![Resumen de industrias (v1.4)](docs/screenshots/v14-overview.png)

*Resumen de industrias (v1.4)*

![Red de relaciones centrada en Apple (v1.9)](docs/screenshots/v19-network.png)

*Red de relaciones centrada en Apple (v1.9)*

![Vista de tabla de empresas (v1.4)](docs/screenshots/v14-table.png)

*Vista de tabla de empresas (v1.4)*

## Funciones

- Una aplicación web (React + Vite + TypeScript) y una aplicación de escritorio Electron.
- Los datos de referencia v3.3 incluidos funcionan sin conexión; puede restaurar el conjunto integrado.
- Actualización automática local (diaria por defecto): cotizaciones, divisas, SEC, GLEIF, Wikidata, fuentes macro y comerciales, luego capitalización / ingresos recalculados.
- Crecimiento de relaciones: examinar informes anuales de cotizadas en EE. UU. / ADR, marcar aristas nuevas para revisión y dejar intactas las relaciones existentes de alta confianza.

## Requisitos

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Escritorio: Electron (`desktop`)
- Scripts de datos Python opcionales (`industry-map/data`)

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

Aplicación web:

```bash
cd industry-map
npm install
npm run build
```
Escritorio: copie la compilación web en `desktop/web` y luego:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 para depurar
```
En Windows, los datos locales viven en `%APPDATA%\全球产业链地图\industry-data\`. Véase `README-构建说明.md` y `使用说明.txt`.

## Stack tecnológico

- Web: React 19 + Vite 8 + TypeScript (industry-map)
- Escritorio: Electron (desktop)
- Scripts de datos Python opcionales (industry-map/data)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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


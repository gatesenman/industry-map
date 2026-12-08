# Отраслевая карта

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Мировая карта промышленных цепочек компаний и связей, с локальными обновлениями данных

**3.3.0** · Карта мировых производственных цепочек. Версия данных v3.3: 228 компаний и 618 связей. Настольное приложение может обновлять котировки и связи локально и поставляет автономную основу.

- Веб-приложение (React + Vite + TypeScript) и настольное приложение Electron.
- Входящие в поставку базовые данные v3.3 работают офлайн; можно восстановить встроенный набор.
- Локальное автообновление (по умолчанию ежедневно): котировки, валюты, SEC, GLEIF, Wikidata, макро- и торговые источники, затем пересчитанная капитализация / выручка.
- Рост связей: просматривать годовые отчёты компаний, торгуемых в США / ADR, помечать новые рёбра для проверки и оставлять нетронутыми уже имеющиеся высоконадёжные связи.

- Веб: React 19 + Vite 8 + TypeScript (`industry-map`)
- Рабочий стол: Electron (`desktop`)
- Необязательные скрипты данных на Python (`industry-map/data`)

Исходный код в корне репозитория. В этом репозитории установщиков нет.

Веб-приложение:

```bash
cd industry-map
npm install
npm run build
```
Рабочий стол: скопируйте веб-сборку в `desktop/web`, затем:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 для отладки
```
В Windows локальные данные находятся в `%APPDATA%\全球产业链地图\industry-data\`. См. `README-构建说明.md` и `使用说明.txt`.

- [Заметки по сборке](README-构建说明.md)
- [Инструкции по использованию](使用说明.txt)

## Снимки экрана

![Обзор отраслей (v1.4)](docs/screenshots/v14-overview.png)

*Обзор отраслей (v1.4)*

![Сеть связей с Apple в центре (v1.9)](docs/screenshots/v19-network.png)

*Сеть связей с Apple в центре (v1.9)*

![Табличный вид компаний (v1.4)](docs/screenshots/v14-table.png)

*Табличный вид компаний (v1.4)*

## Возможности

- Веб-приложение (React + Vite + TypeScript) и настольное приложение Electron.
- Встроенные базовые данные v3.3 работают без сети; встроенный набор можно восстановить.
- Локальное автообновление (по умолчанию ежедневно): котировки, валюты, SEC, GLEIF, Wikidata, макро- и торговые источники, затем пересчитанная капитализация / выручка.
- Рост связей: просматривать годовые отчёты компаний, торгуемых в США / ADR, помечать новые рёбра для проверки и оставлять нетронутыми уже имеющиеся высоконадёжные связи.

## Требования

- Веб: React 19 + Vite 8 + TypeScript (`industry-map`)
- Рабочий стол: Electron (`desktop`)
- Необязательные скрипты данных на Python (`industry-map/data`)

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

Веб-приложение:

```bash
cd industry-map
npm install
npm run build
```
Рабочий стол: скопируйте веб-сборку в `desktop/web`, затем:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 для отладки
```
В Windows локальные данные находятся в `%APPDATA%\全球产业链地图\industry-data\`. См. `README-构建说明.md` и `使用说明.txt`.

## Технологии

- Веб: React 19 + Vite 8 + TypeScript (industry-map)
- Рабочий стол: Electron (desktop)
- Необязательные скрипты данных на Python (industry-map/data)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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


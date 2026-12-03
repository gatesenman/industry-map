# Industriekarte

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Weltweite Industriekettenkarte von Unternehmen und Beziehungen, mit lokalen Datenaktualisierungen

**3.3.0** · Eine weltweite Karte von Industrieketten. Datenversion v3.3: 228 Unternehmen und 618 Beziehungen. Die Desktop-App kann Kurse und Beziehungen lokal aktualisieren und liefert eine Offline-Grundlage.

- Eine Web-App (React + Vite + TypeScript) und eine Electron-Desktop-App.
- Die mitgelieferten v3.3-Grundlagendaten funktionieren offline; Sie können den eingebauten Datensatz wiederherstellen.
- Lokale automatische Aktualisierung (standardmäßig täglich): Kurse, Devisen, SEC, GLEIF, Wikidata, Makro- und Handelsquellen, dann neu berechnete Marktkapitalisierung / Umsätze.
- Beziehungswachstum: Jahresberichte US-notierter / ADR-Unternehmen durchsuchen, neue Kanten zur Prüfung markieren und vorhandene Beziehungen mit hohem Vertrauen unberührt lassen.

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Desktop: Electron (`desktop`)
- Optionale Python-Datenskripte (`industry-map/data`)

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

Web-App:

```bash
cd industry-map
npm install
npm run build
```
Desktop: kopieren Sie die Web-Erstellung nach `desktop/web`, dann:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 zum Debuggen
```
Unter Windows liegen lokale Daten in `%APPDATA%\全球产业链地图\industry-data\`. Siehe `README-构建说明.md` und `使用说明.txt`.

- [Erstellungshinweise](README-构建说明.md)
- [Nutzungshinweise](使用说明.txt)

## Screenshots

![Industrie-Übersicht (v1.4)](docs/screenshots/v14-overview.png)

*Industrie-Übersicht (v1.4)*

![Beziehungsnetzwerk mit Apple im Zentrum (v1.9)](docs/screenshots/v19-network.png)

*Beziehungsnetzwerk mit Apple im Zentrum (v1.9)*

![Firmentabelle (v1.4)](docs/screenshots/v14-table.png)

*Firmentabelle (v1.4)*

## Funktionen

- Eine Web-App (React + Vite + TypeScript) und eine Electron-Desktop-App.
- Die mitgelieferten v3.3-Basisdaten funktionieren offline; den integrierten Datensatz können Sie wiederherstellen.
- Lokale automatische Aktualisierung (standardmäßig täglich): Kurse, Devisen, SEC, GLEIF, Wikidata, Makro- und Handelsquellen, dann neu berechnete Marktkapitalisierung / Umsätze.
- Beziehungswachstum: Jahresberichte US-notierter / ADR-Unternehmen durchsuchen, neue Kanten zur Prüfung markieren und vorhandene Beziehungen mit hohem Vertrauen unberührt lassen.

## Voraussetzungen

- Web: React 19 + Vite 8 + TypeScript (`industry-map`)
- Desktop: Electron (`desktop`)
- Optionale Python-Datenskripte (`industry-map/data`)

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

Web-App:

```bash
cd industry-map
npm install
npm run build
```
Desktop: kopieren Sie die Web-Erstellung nach `desktop/web`, dann:

```bash
cd desktop
npm install
npx electron .          # IM_NOAUTO=1 zum Debuggen
```
Unter Windows liegen lokale Daten in `%APPDATA%\全球产业链地图\industry-data\`. Siehe `README-构建说明.md` und `使用说明.txt`.

## Technik

- Web: React 19 + Vite 8 + TypeScript (industry-map)
- Desktop: Electron (desktop)
- Optionale Python-Datenskripte (industry-map/data)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

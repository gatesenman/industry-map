# 산업 지도

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

기업과 관계의 세계 산업 사슬 지도. 로컬 데이터 업데이트를 지원하며

**3.3.0** · 전 세계 산업 사슬 지도. 데이터 버전 v3.3: 회사 228곳과 관계 618개. 데스크톱 앱은 시세와 관계를 로컬에서 업데이트할 수 있으며 오프라인 기준을 제공합니다.

- 웹 앱(React + Vite + TypeScript)과 Electron 데스크톱 앱.
- 동봉된 v3.3 기준 데이터는 오프라인에서 동작하며, 내장 데이터셋을 복원할 수 있습니다.
- 로컬 자동 업데이트(기본은 매일): 시세, 환율, SEC, GLEIF, Wikidata, 거시와 무역 소스 후 시가총액 / 매출을 다시 계산합니다.
- 관계 성장: 미국 상장 / ADR 연차 보고서를 훑고, 새 간선을 검토용으로 표시하며, 기존 고신뢰 관계는 그대로 둡니다.

- 웹: React 19 + Vite 8 + TypeScript(`industry-map`)
- 데스크톱: Electron(`desktop`)
- 선택적 Python 데이터 스크립트(`industry-map/data`)

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

웹 앱:

```bash
cd industry-map
npm install
npm run build
```
데스크톱: 웹 빌드를 `desktop/web`에 복사한 뒤:

```bash
cd desktop
npm install
npx electron .          # 디버그는 IM_NOAUTO=1
```
Windows에서 로컬 데이터는 `%APPDATA%\全球产业链地图\industry-data\`에 있습니다. `README-构建说明.md`와 `使用说明.txt`를 보세요.

- [빌드 안내](README-构建说明.md)
- [사용 안내](使用说明.txt)

## 스크린샷

![산업 개요 (v1.4)](docs/screenshots/v14-overview.png)

*산업 개요 (v1.4)*

![Apple을 중심으로 한 관계 네트워크 (v1.9)](docs/screenshots/v19-network.png)

*Apple을 중심으로 한 관계 네트워크 (v1.9)*

![회사 표 보기 (v1.4)](docs/screenshots/v14-table.png)

*회사 표 보기 (v1.4)*

## 기능

- 웹 앱(React + Vite + TypeScript)과 Electron 데스크톱 앱.
- 포함된 v3.3 기준 데이터는 오프라인에서 동작하며, 내장 데이터셋을 복원할 수 있습니다.
- 로컬 자동 업데이트(기본은 매일): 시세, 환율, SEC, GLEIF, Wikidata, 거시와 무역 소스 후 시가총액 / 매출을 다시 계산합니다.
- 관계 성장: 미국 상장 / ADR 연차 보고서를 훑고, 새 간선을 검토용으로 표시하며, 기존 고신뢰 관계는 그대로 둡니다.

## 요구 사항

- 웹: React 19 + Vite 8 + TypeScript(`industry-map`)
- 데스크톱: Electron(`desktop`)
- 선택적 Python 데이터 스크립트(`industry-map/data`)

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

웹 앱:

```bash
cd industry-map
npm install
npm run build
```
데스크톱: 웹 빌드를 `desktop/web`에 복사한 뒤:

```bash
cd desktop
npm install
npx electron .          # 디버그는 IM_NOAUTO=1
```
Windows에서 로컬 데이터는 `%APPDATA%\全球产业链地图\industry-data\`에 있습니다. `README-构建说明.md`와 `使用说明.txt`를 보세요.

## 기술 스택

- 웹: React 19 + Vite 8 + TypeScript(industry-map)
- 데스크톱: Electron(desktop)
- 선택적 Python 데이터 스크립트(industry-map/data)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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


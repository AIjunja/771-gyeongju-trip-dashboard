# 771 경주 여행 대시보드

7명 남자 경주 1박 2일 여행을 한 화면에서 볼 수 있게 만든 정적 웹사이트입니다.

## 구성

- `index.html`: 정적 페이지 엔트리
- `styles.css`: 카카오톡 감성의 여행 대시보드 스타일
- `data.js`: 일정, 장소, 숙소, 맛집, 예산, 체크리스트 데이터
- `script.js`: 탭 전환, 카드 렌더링, 체크리스트 저장 기능
- `assets/`: Moneygraphy 폰트와 경주 여행 이미지
- `source-pack.md`: Notion/Scrapling 기반 출처 메모

## 로컬 확인

```bash
python -m http.server 8787
```

브라우저에서 `http://127.0.0.1:8787/`로 접속합니다.

## 테스트

```bash
node tests/dashboard-contract.test.mjs
```

## GitHub Pages 배포 메모

`main` 브랜치에 푸시하면 `.github/workflows/pages.yml` 워크플로가 정적 파일을 GitHub Pages로 배포합니다.

단, GitHub Pages는 저장소 설정과 플랜의 영향을 받습니다. 현재 저장소가 `private`이면 GitHub Free 플랜에서는 Pages 생성이 막힐 수 있습니다. 이 경우 저장소를 공개로 전환하거나, private Pages를 지원하는 플랜으로 변경한 뒤 다시 워크플로를 실행해야 합니다.

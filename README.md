# 박성민 포트폴리오

React + Vite로 만든 1페이지 포트폴리오. Claude Artifact로 먼저 디자인한 뒤, 실제 배포를 위해 컴포넌트 기반
React 프로젝트로 옮긴 버전입니다.

## 로컬 개발

```bash
npm install
npm run dev       # http://localhost:5173
```

## 빌드

```bash
npm run build      # dist/ 에 정적 파일 생성
npm run preview    # 빌드 결과 로컬 확인
```

## 배포 (Docker + Nginx)

```bash
docker compose up -d --build   # http://localhost:8080
```

- `Dockerfile`: Node로 빌드 → Nginx로 정적 파일 서빙 (멀티스테이지)
- `nginx.conf`: gzip, 정적 자산 캐시 헤더 설정
- 다른 포트로 붙이거나 리버스 프록시(예: 기존 NCP/Nginx 인프라) 뒤에 둘 경우
  `docker-compose.yml`의 포트 매핑만 바꾸면 됩니다.

## 구조

```
src/
  data/content.js       # 모든 카피(경력/스킬/프로젝트 등) — 내용 수정은 여기서만
  assets/images/        # 스크린샷 · 프로필 사진
  hooks/                # useTheme(다크모드), useReveal(스크롤 애니메이션), useScrollSpy(내비게이션)
  components/           # 섹션별 컴포넌트 (Hero, SectionFit, CaseKins, CaseFems, CaseKraken …)
  index.css             # 디자인 토큰(다크/라이트) + 전체 스타일
```

## 내용 수정하기

문구·경력·프로젝트 내용은 대부분 `src/data/content.js` 하나만 고치면 됩니다. 컴포넌트를 건드릴 필요는
거의 없습니다. 스크린샷을 교체하려면 `src/assets/images/`에 파일을 넣고 `src/assets/images/index.js`에
한 줄 추가한 뒤 `content.js`의 `key`를 맞춰주면 됩니다.

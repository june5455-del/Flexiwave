# PROGRESS — FlexiWave Portfolio

_Updated: 2026-06-19_

## Phase: 디자인/목업 (정적 프론트, 백엔드 없음)

### Done
- Adobe 초안 + 23장 덱 검토 → 실제 프로젝트 18개 추출(RAYFACE, K6, DUAL SONIC, …).
- 사이트용 이미지 24장 준비: `site/assets/img/` (+ 로고 2종).
- 아키텍처·플랜 확정(아래 요약). 비주얼 = 화이트 미니멀.
- **Google Drive를 클라우드 작업공간으로 전환**(정식 위치 = 여기). `CLAUDE.md` 작성.

### Done (cont.)
- 디자인 시스템(`site/css/base.css`,`app.css`) + 데이터(`site/js/data.js`, 18개) + **Works Masonry 랜딩**(`site/index.html`,`js/works.js`,`js/main.js`) 완성·검증.
  featured 상단 고정 · 종횡비 기반 Masonry(겹침 버그 수정: `.card__inner` 측정) · 필터(All/Award/Product/ETC) · 호버(scale 1.035/overlay/award badge fade) · 반응형(3→2→1열) · 콘솔 무오류.
- 프리뷰: `site/server.cjs`(정적, 포트 argv/기본 5510) + `~/.claude/launch.json`의 "flexiwave" 설정. `preview_start("flexiwave")`.

### Done (cont. 2) — 메뉴 재편
- **메뉴: Main · Works · Awards** (Contact는 푸터에 유지).
  - **Main**(`index.html` + `js/home.js`): 대표작 6개를 **와이드 블록으로 세로 스크롤**. 순서 = `data.js`의 `MAIN_FEATURED`(rayface,k6,dualsonic,r2studioq,viewi,k5). 블록 = 16:7 배너 + 01–06 넘버 + 제목/서브·카테고리/연도·수상, 호버 줌·reveal.
  - **Works**(`works.html`): 전체 18개 Masonry + 필터(All/Award/Product/ETC).
  - **Awards**(`awards.html`): award 필드 보유 6개, 배지 **상시 노출**. `works.js`를 `grid[data-collection]`(works|awards)로 일반화.
  - 검증(eval): Main 6 / Works 18 / Awards 6, 콘솔 무오류. (※ preview_screenshot은 샌드박스에서 타임아웃 — 라이브 패널로 확인.)

### Done (cont. 3) — 코딩 준비 / 저장소 이전 (2026-06-19)
- **정식 작업공간을 Git 저장소로 이전.** 위치 `…\Claude_Works_G_drive\Flexiwave`(Drive 안) + GitHub `june5455-del/Flexiwave`(public·빈 상태). 사이트 파일을 **저장소 루트**로 옮김(`new_project/site/*` → 루트).
- 추가: `firebase.json`(Hosting, public="."), `.firebaserc`(flexiwave-19b05), `.gitignore`, `README.md`.
- 경로 주의: 사이트가 **루트로 이동** → 이후 경로는 `site/` 접두어 없이 루트 기준.
- ⚠️ 미완(사용자 직접): ① GitHub 푸시 인증(gh 설치 + `gh auth login`) → 첫 push  ② Firebase 개인계정 로그인(현재 CLI=회사계정이라 flexiwave-19b05 권한 없음) + 서비스 활성화 + 웹 config 전달.

### Next
1. (사용자) gh 설치+로그인 → 첫 커밋 push / firebase 개인계정 전환·서비스 활성화·웹 config 전달.
2. **2차 디자인 검토 피드백 반영**(현재 대기).
3. `project.html` + `js/project.js` — 상세(Hero → Info → blocks → result, 이전/다음). 카드/블록 클릭 404 해결.
4. (선택) `contact.html` — 연락처 + 폼.
5. 백엔드: Firestore 데이터 모델 + `data.js`→Firestore 교체 + 관리자 CMS.

### Design rules (브리프 기준)
- 화이트 배경 / 니어 블랙. 색은 작업물이 담당, UI 포인트색 최소.
- 랜딩 = Works. 방문 즉시 썸네일. 히어로/자기소개/인사말/과한 브랜딩 **없음**.
- Masonry: 썸네일 크기 다양 + 넉넉한 여백 + 시각 리듬.
- 카드 최소 정보: 이름 / 카테고리 / 연도. 호버: 이미지 102–105% 확대 · 부드러운 오버레이 · 이름 fade-in · 200–300ms. 패럴랙스/3D/글리치/네온 **금지**.
- 상세: Hero → Info(역할/범위/연도/클라이언트/주요업무) → Content 블록 → (Process) → Result.
- Contact: email/phone/linkedin/location + 폼(name/email/message).

### Project facts
- 이름: 최용민(Yongmin Choi). 브랜드: FlexiWave. 연락처: 010-9597-5455 / ld_lab@naver.com.
- 수상: Red Dot 2019(K6), Good Design Korea(K5·K2·DUAL SONIC·RAYFACE100), IDEA 2010(VIEW-i).
- 콘텐츠 인벤토리(18): Award[RAYFACE/RAYFACE200/RAYFACE100/K6/K5/K2/DUAL SONIC/VIEW-i] · Mass·Concept[R2 STUDIO Q/DUAL SONIC Concept/KDS·KDL/K9000/WASHBASIN/RANGE HOOD/Camping Table] · ETC[RAY 3D Animation/Calendar/KISAN Profile].

### Later (개인 Firebase 계정 — 지금 안 함)
Firestore 데이터 모델 / Storage / Auth(admin claim) / Functions(이미지 리사이즈) / 관리자 CMS / 성능.
프론트의 데이터 소스만 `data.js`(JSON) → Firestore로 교체하는 구조라 이행 비용 낮음.
참고 플랜 원본: 사용자 PC `~/.claude/plans/crispy-purring-beaver.md` (이 PROGRESS에 핵심 반영됨).

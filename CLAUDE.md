# FlexiWave Portfolio — Project Guide (for Claude Code)

## What this is
최용민(Yongmin Choi) — 20년차 프리랜서 제품/산업 디자이너의 개인 포트폴리오 웹사이트.
성격: 작업물 중심의 "디지털 아카이브". 화이트 배경·니어 블랙, 건축 스튜디오/Apple 수준의 절제.
메뉴: **Main · Works · Awards · Contact** (Contact는 2026-06-30 상단 메뉴 우측 끝으로 이동, 푸터는 `FlexiWave` + ©만).

## ☁️ Workspace & continuity — 새 기기/세션 시작 시 먼저 읽기
- **정식 작업공간 = 이 Git 저장소.** GitHub: https://github.com/june5455-del/Flexiwave (public).
- 위치: Google Drive 안 `…\Claude_Works_G_drive\Flexiwave` (이 PC: `G:\내 드라이브\Work\Claude_Works_G_drive\Flexiwave`).
  Drive로도 동기화되지만 **정식 히스토리는 GitHub** — 세션은 `git pull`로 시작, 작업 후 `git push`. Drive에서 `.git`이 꼬이면 GitHub에서 재클론.
- **한 번에 한 기기만** 작업(Drive 충돌 방지). 태블릿은 claude.ai/code(웹) + 이 저장소.
- ⚠️ Claude의 대화기록·자동 메모리는 저장소에 동기화되지 않음(`~/.claude`, 기기별·절대경로 기준). → **이 `CLAUDE.md` + `PROGRESS.md`가 연속성의 기준 문서.**
- 📌 **작업 관례(사용자 요청): 당일 작업 종료 시 `CLAUDE.md`/`PROGRESS.md`를 최신화하고 commit + push** — 다른 PC가 그대로 이어가도록.
- 📒 **세션 로그: 매 작업일 `logs/YYYY-MM-DD.md`를 추가**(한 일·환경 메모·다음 작업). 핵심은 `PROGRESS.md`에도 반영. Drive 동기화로 다른 PC의 Claude Code가 이어받음.
- ▶️ **빠른 미리보기: `open.html` 더블클릭**(서버 불필요·상대경로). Node가 있는 PC는 `node server.cjs`(localhost:5510)도 가능.
- deprecated(편집 금지): `…\Claude_Works_G_drive\new_project`(옛 목업·원본 덱 보관), `C:\Users\Admin\Documents\Claude_works\new_project`.

## ☁️ Infra
- **GitHub:** june5455-del/Flexiwave (public). **2026-06-30 첫 push 완료**(커밋 `668904a`까지 origin/main 반영) — 이제 다른 PC는 `git clone`/`git pull`로 최신을 그대로 이어받음.
  - ⚠️ **푸시 인증 주의**: 이 PC(및 회사 환경)는 git credential manager에 **회사 계정(ATEC-marketing)** 이 저장돼 있어, 개인 저장소(june5455-del) push 시 403. → 개인 계정 **PAT(classic, `repo` scope)** 토큰을 URL에 넣어 push하거나(`git push https://june5455-del:<TOKEN>@github.com/june5455-del/Flexiwave.git main`), **`gh` CLI 설치 후 `gh auth login`**(권장·CLAUDE 관례). `gh` 미설치 상태. 자격증명은 회사계정 덮어쓰기 우려로 영구 저장 안 함.
  - 새 PC에서 처음 받기: `git clone https://github.com/june5455-del/Flexiwave.git`. read(clone/pull)는 public이라 인증 불필요, write(push)만 위 인증 필요.

### 🔐 법인↔개인 계정 분리 (사용자 강력 지시 — 혼용 금지)
이 저장소가 회사 PC에 같이 있을 때, **ATEC 법인(GitHub `ATEC-marketing`/`atecmarketing11`)과 FlexiWave 개인(GitHub `june5455-del`/`june5455@gmail.com`/Firebase flexiwave-19b05)을 절대 섞지 말 것.**
- **이 repo는 개인 전용으로 격리**: `.git/config` local에 ① author = `june5455`/`june5455@gmail.com` ② `credential.helper ""`(회사 manager 상속 차단) + `gh`(개인) helper. → 이 repo만 개인 gh 인증, 다른 repo는 그대로 회사. **저장소 위치로 자동 분리.**
- gh 활성계정 = 개인(`gh auth status`로 확인). **❌ `gh auth setup-git`을 global로 실행 금지**(회사 push가 개인계정으로 새어나감). ❌ 개인 자격증명을 github.com 전역 저장 금지.
- 새 PC에서 회사 작업도 같이 한다면 동일 원칙으로 격리(또는 gh 멀티계정 `gh auth switch`). 회사 push가 필요하면 사용자와 먼저 상의.
- **Firebase:** 프로젝트 `flexiwave-19b05` (개인 계정 소유). Hosting + 이후 Firestore/Storage/Auth/Functions.
  ⚠️ 이 PC의 firebase CLI는 **회사 계정(atecmarketing11)** 으로 로그인됨 → 배포 전 개인 계정으로 `firebase login:add` / `firebase use --add` 필요.

## Current scope (사용자와 확정)
- **지금: 디자인/목업 단계** — 정적 프론트(바닐라 HTML/CSS/JS), 백엔드 없음. `js/data.js`가 목업 데이터.
- **다음: 백엔드/CMS** — Firebase(Firestore/Storage/Auth/Functions/Hosting) + 관리자(블록 에디터·미디어 라이브러리·태그·초안/공개/비공개/대표고정/드래그). 프론트는 `data.js` 소스만 Firestore로 교체.

## Stack & conventions
- 바닐라 HTML/CSS/JS, 무빌드. 폰트 Inter(한글 섞이면 Pretendard).
- 백엔드 단계는 기존 영업 포털 관례(바닐라 + `_*.cjs` 관리 스크립트, custom-claim 관리자 인증) 미러링.

## Where things are (저장소 루트)
- 사이트: `index.html`(Main) · `works.html` · `awards.html` · `project.html`(상세) · `contact.html` · `css/` · `js/`(data·main·works·home·project·awards·contact) · `assets/img/`(24장)
- **관리자(목업 CMS): `admin/`** — `login.html` · `index.html`(Content: 탭 Main/Works/Awards + 드래그 정렬 + 편집폼) · `analytics.html`(Visitors: 접속자 로그 목업) · `admin/css/` · `admin/js/`(admin·analytics). 진입 = 모든 페이지 우하단 톱니(`main.js`가 자동 주입) → `admin/login.html`.
- Contact 폼 = **Web3Forms**(access key in `contact.html`, 서버리스). 실이메일 비노출, 폼으로만 수신.
- 설정: `firebase.json` · `.firebaserc`(flexiwave-19b05) · `.gitignore`
- 로컬 프리뷰: `node server.cjs` → http://localhost:5510 (preview_start("flexiwave"))
- 진행상황/다음 단계: **`PROGRESS.md`**
- (원본 23장 덱은 저장소 미포함 — Drive `…/new_project/FlexiWave_Portfolio_2024/`에 보관)

## ✍️ 콘텐츠 편집 워크플로우 (A안 — 백엔드 없이, 2026-06-30)
관리자(`admin/`)에서 순서·내용·모델명을 편집하고 사이트에 반영하는 방법. **실제 업로드/수정 작업은 주로 다른(집) PC에서 수행.**
- **편집 지속**: admin에서 편집하면 그 브라우저 **localStorage**에 자동 저장(사이드바 하단 "Saved locally" 표시). 새로고침·재방문해도 유지.
- **순서**: 탭(Main/Works/Awards)별 드래그로 정렬 → 각각 `MAIN_FEATURED`/`PROJECTS 배열 순서`/`AWARD_ORDER`에 대응. 프론트(`home.js`/`works.js`/`awards.js`)가 이 순서를 그대로 표시.
- **반영(배포용)**: admin 사이드바 하단 **`Export data.js`** → 다운로드된 `data.js`로 저장소 **`js/data.js`를 교체** → `git commit`+`push` → `firebase deploy`.
- **다른 PC 이어받기**: `git pull`로 최신 `js/data.js` 받으면 admin이 그걸 기준으로 시작. (그 PC에 옛 localStorage가 남아 새 data.js가 안 보이면 admin **`Reset`** 클릭.) 미완성 편집을 파일로 옮기려면 **`Import`**(이전 Export한 data.js 불러오기).
- **이미지**: 정적 사이트라 admin에서 실제 업로드 불가. 이미지 파일을 **`assets/img/`에 직접 넣고**(git으로 공유) admin에서 파일 선택 시 경로(`assets/img/파일명`)가 지정됨. 미리보기는 임시.
- ⚠️ 편집을 마칠 때마다 **Export→data.js 교체→push**로 매듭짓기(진행 중 localStorage는 기기별이라 자동 동기화 안 됨).

## How to continue
`PROGRESS.md`를 읽고 최신 상태·다음 작업을 이어갈 것.

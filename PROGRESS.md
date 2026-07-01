# PROGRESS — FlexiWave Portfolio

_Updated: 2026-06-30_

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
- ⚠️ 미완(사용자 직접): ① ~~GitHub 푸시 인증~~ → **2026-06-30 첫 push 완료**(PAT classic·repo scope, 토큰 URL 방식. gh는 여전히 미설치)  ② Firebase 개인계정 로그인(현재 CLI=회사계정이라 flexiwave-19b05 권한 없음) + 서비스 활성화 + 웹 config 전달.

### Done (cont. 4) — 프리뷰/연속성 (2026-06-26)
- **런처 `open.html` 추가**: Main/Works/Awards 상대경로 링크. 어느 PC에서나 더블클릭으로 열림(서버 불필요).
- ✅ **이 PC Node.js 설치 완료** — 포터블 v24.18.0 LTS를 `%LOCALAPPDATA%\nodejs-portable`(관리자 권한 없이)에 설치+User PATH 등록. `node server.cjs` → http://localhost:5510 정상(200). (`node` 미인식 시 터미널 재시작.) `file://`(open.html)도 여전히 가능.
- **`logs/` 폴더 신설** — 세션별 `logs/YYYY-MM-DD.md`로 다른 PC가 이어받도록 기록. (Drive 동기화 기반 연속성.)

### Done (cont. 5) — 상세 페이지 (2026-06-26)
- **`project.html` + `js/project.js` 완성** — 카드/블록 클릭 404 해결. `?id=`로 `window.PROJECTS`에서 찾아 렌더: 뒤로(→Works) · 카테고리 · 큰 제목/서브 · Info facts(Client/Role/Scope/Year/Award/Tags, 있는 필드만) · 풀폭 Hero · intro 텍스트 · gallery 콘텐츠 블록(hero 제외) · Prev/Next(전체 18개 순환). 잘못된 id는 "Not found" + Works 복귀.
- CSS는 기존 `app.css`의 `.detail*`/`.fact`/`.blocks`/`.pnav` 재사용(추가 CSS 불필요).
- 검증(preview localhost:5510): 18/18 id 해석·이미지 누락 0·prev/next 순환·award 행 표시(K6=Red Dot 2019)·404 대체화면, 콘솔 무오류.

### Done (cont. 6) — 2차 검토 반영 · Contact · 관리자 CMS · 공개 준비 (2026-06-30)
- **Works 카드 비율 2종 표준화** — 기존 16:9·1:1 등 4종 → 가로 `4/3`(13개) / 세로 `3/4`(5개)로 통일(`js/data.js`만 수정, masonry 그대로). Awards 그리드는 4열로 축소(데스크탑).
- **Awards 페이지 리디자인** — 선반/액자 컨셉 검토했으나 표현 한계로 폐기 → **간결한 1px 프레임 + 하단 풀폭 링크 버튼**. 프레임=수상내역(증서) 이미지(`awardImg`), 버튼=제품 썸네일(`awardThumb`)+제품명+"View product"(둘 다 제품 상세로). 미설정 시 `img`로 fallback. `js/awards.js`(전용), `.award-*` CSS.
- **관리자 목업 CMS 신설(`admin/`)** — ① 진입 = 모든 페이지 **우하단 톱니**(`main.js` 자동 주입) → `admin/login.html`(목업 로그인, 아무 값). ② `admin/index.html` = **Content 뷰**: 사이드바 탭 **Main/Works/Awards 분리** + **드래그앤드롭 순서 변경**(탭별 독립 순서, 순번 표시, 핸들 강조) + 편집폼(이미지·비율·기본정보·크레딧·인트로 + Placement 체크박스로 Main/Awards 소속 토글 + 수상항목엔 awardImg/awardThumb 2슬롯). ③ `admin/analytics.html` = **Visitors 뷰**: 접속자 로그 목업(KPI·일별막대·기기도넛·인기페이지·유입·최근방문, 7/30/90일). 쿠키리스·익명 집계 안내. 상단 Content/Visitors 탭 전환.
- **Contact 페이지 신설(`contact.html` + `js/contact.js`)** — 좌(소개+정보) / 우(폼) 2열. **Web3Forms** 서버리스 폼(Name/Email/Message), access key 반영·**실발송 테스트 성공**(200). 정보 = Location(Seoul, Korea) + Instagram(@flexiwave_portfolio). honeypot 스팸가드. 미설정 시 가드.
- **메뉴/푸터 개편(전 페이지)** — **Contact를 상단 메뉴 우측 끝**으로(메뉴=Main·Works·Awards·Contact). **푸터에서 이름·이메일 삭제** → 좌 `FlexiWave` + 우 `©`만. **실이메일(ld_lab@naver.com) 사이트 전체 비노출** → 폼으로만 수신(스팸봇 회피).

### Done (cont. 7) — A안 콘텐츠 편집(admin 실작동화) + 배포 준비 (2026-06-30)
- **순서 편집이 프론트에 실제 반영**: `data.js`에 `AWARD_ORDER` 추가. `works.js` featured 강제정렬 제거(=PROJECTS 배열 순서 표시), `awards.js`가 `AWARD_ORDER` 순서 사용, `home.js`는 `MAIN_FEATURED`. → admin 탭별 드래그 순서가 그대로 사이트에 반영.
- **admin A안 완성**(백엔드 없이): ① **localStorage 자동저장**(편집 지속·"Saved locally") ② **Export data.js**(편집→배포용 파일 다운로드) ③ **Import**(이전 export 파일로 이어받기) ④ **Reset**(data.js 기준 초기화). 사이드바 하단 툴바.
- **이미지**: 실업로드 없음(정적) → admin에서 파일 선택 시 경로 `assets/img/파일명` 지정, 실제 파일은 저장소에 직접 추가(안내 문구 표시).
- **배포 준비**: `firebase.json` ignore에 `admin/**`·`logs/**`·`open.html`·`**/*.md` 추가(공개서 관리자·내부로그 노출 차단). 톱니(admin 진입)는 `main.js`에서 **localhost/file에서만 표시**(공개 배포엔 admin 진입점 없음). firebase CLI는 회사계정 로그인 상태 → 배포 시 `--account june5455@gmail.com` 명시 필요.
- **워크플로우 문서화**: `CLAUDE.md`에 "콘텐츠 편집 워크플로우(A안)" 섹션 — 실제 편집은 주로 다른(집) PC에서 수행(회사 PC는 제약). 편집→Export→data.js 교체→push→deploy, 다른 PC는 pull로 이어받기.

### 공개 배포 결정 (체크리스트로 한 번에 작업 예정 — 지금 구현 X)
- **방문자 분석 = 쿠키리스 확정**(사용자: 쿠키 동의 배너 없는 쪽). → **Cloudflare Web Analytics** 1순위(무료·코드 한 줄). GA4(쿠키+동의배너) 대신. 푸터에 개인정보 처리방침 링크 1개 + "익명 통계 수집" 한 줄이면 충분(클릭 동의 배너 면제).
- **커스텀 이메일** — 완전 무료 불가, **도메인 비용(연 ~1.5만원, .com)만** 내면 메일 0원. **받기 우선**: 도메인 구입 → **Cloudflare Email Routing(무료 포워딩)** → 네이버 수신. 보내기(브랜드 주소)는 추후(Zoho 무료 등). web.app 서브도메인은 메일 불가. Web3Forms는 표시용 위장 이메일 미제공.
- **비용 요약** — 도메인 외 전부 무료(이메일·분석·Firebase Hosting Spark·SSL). 초기 ~1.5만 + 매년 갱신 ~1.5만.
- ⚠️ **공개 전 사용자 작업**: 도메인명 결정·구입 → Cloudflare(분석+메일라우팅) 세팅 → 처리방침 페이지/푸터 링크 → Contact 이메일을 `contact@도메인`으로 교체. (analytics 페이지는 실데이터 연동만 남음)

### Next
1. (사용자) gh 설치+로그인 → 첫 커밋 push / firebase 개인계정 전환·서비스 활성화·웹 config 전달.
2. (사용자) **공개 배포 체크리스트**(위 "공개 배포 결정") 한 번에 진행 — 도메인·Cloudflare 분석/메일·처리방침.
3. **추가 디자인 검토 피드백 반영**(상시 대기).
4. (선택) 상세 페이지 보강: 대부분 작업물의 `gallery`가 hero 1장뿐 → 콘텐츠 블록용 추가 이미지/Process·Result 텍스트 확보(디자이너 제공). 2장/3장 그리드(`block--two/three`)도 준비돼 있음.
5. (선택) Awards 수상내역(증서) 이미지·제품 썸네일 실제 에셋 확보 → `data.js`의 award 항목에 `awardImg`/`awardThumb` 연결(현재 제품 이미지로 fallback 중).
6. 백엔드: Firestore 데이터 모델 + `data.js`→Firestore 교체. **관리자 CMS는 `admin/` 목업 완성** → Firebase Auth(custom-claim) + Firestore 쓰기로 실제화. 접속자 로그는 Cloudflare 분석 API 연동.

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

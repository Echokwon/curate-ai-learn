# KAEC 관리자 화면 설정·사용 안내

관리자는 `https://kaec.kr/cms`에서 **센터 소식(AI 소식) · CEO 칼럼 · 교육/컨설팅 실적**을
쓰고, 고치고, 지울 수 있습니다. 저장하면 1~2분 안에 사이트에 반영됩니다.

모두 **무료**로 동작합니다. 카드 등록이 필요한 서비스(R2, Zero Trust)는 쓰지 않습니다.
- 로그인: 관리자 비밀번호 (Cloudflare Pages 비밀 설정값 `ADMIN_PASSWORD`)
- 사진: 이미 쓰고 있는 D1 데이터베이스(`kaec-content`)의 `media` 표 (무료 5GB)

---

## 1. 관리자 비밀번호 넣기 (처음 한 번, 직접)

비밀번호는 다른 사람이 대신 넣지 않도록 **직접** 입력해 주세요.

1. Cloudflare 대시보드 → **Workers & Pages** → **kaec-official**
2. **Settings** → **Variables and Secrets** → **Add**
3. 아래처럼 넣고 저장합니다.
   | 칸 | 값 |
   |---|---|
   | Type | **Secret** (암호화) |
   | Variable name | `ADMIN_PASSWORD` |
   | Value | 관리자 비밀번호 |
   | Environment | **Production** |
4. 비밀번호 고르는 법
   - **16자 이상**, 다른 사이트에서 쓰지 않는 것
   - 외우기 쉬운 단어 4~5개를 이어 붙이는 방식을 추천합니다 (예: `초록-바다-연필-구름-2026` 같은 형태. 이 예시는 쓰지 마세요)
5. 설정값은 **다음 배포부터** 적용됩니다. 이미 배포된 뒤에 넣었다면 대시보드의
   **Deployments → 최신 배포 → Retry deployment**로 다시 배포해 주세요.

> 비밀번호를 바꾸려면 같은 화면에서 값을 고치고 다시 배포하면 됩니다.
> 바꾸는 순간 모든 관리자가 자동으로 로그아웃됩니다(담당자가 바뀌었을 때 꼭 바꿔 주세요).

## 2. 사이트에 올리기

이 사이트는 GitHub와 연결되어 있어서, `codex/cloudflare-migration-20261102` 브랜치에
올리면(push) Cloudflare가 자동으로 kaec.kr에 배포합니다.

## 3. 확인하기

1. `https://kaec.kr/cms` 열기 → **관리자 로그인** 화면
2. 1단계 비밀번호 입력 → `사이트 글 관리` 화면이 나오면 완료

### 잘 안 될 때
| 화면에 나온 말 | 확인할 것 |
|---|---|
| 관리자 비밀번호가 아직 설정되지 않았습니다 | 1단계 이름이 정확히 `ADMIN_PASSWORD`인지, Production에 넣었는지, 넣은 뒤 다시 배포했는지 |
| 비밀번호가 맞지 않습니다 | 앞뒤 공백 없이 입력했는지 |
| 여러 번 틀려 잠시 막혔습니다 | 5번 틀리면 15분 동안 막힙니다. 15분 뒤 다시 시도 |
| 로그인 시간이 지났습니다 | 로그인은 24시간 유지됩니다. 다시 로그인 |

미리보기 주소(`*.kaec-official.pages.dev`)에서도 같은 비밀번호로 로그인됩니다.

---

## 관리자 화면 사용법

| 메뉴 | 할 수 있는 일 | 사이트에 나오는 곳 |
|---|---|---|
| 센터 소식 | AI 소식 쓰기·고치기·지우기, 대표 사진 | 첫 화면 '센터 소식', AI 소식 페이지, AI 실습실 › 소식 |
| CEO 칼럼 | 편집기로 칼럼 쓰기(사진·제목·굵게 등), 고치기, 지우기 | 첫 화면 '센터 소식', AI 소식 › CEO 칼럼 |
| 교육 실적 | 교육·컨설팅 실적 추가, 사진, 공개/숨김 | 첫 화면 '교육 실적'·'센터 소식' |
| 문의 게시판 | 문의 읽기(비밀글 포함), 답변 달기·고치기, 숨기기, 지우기 | `/inquiry-board` |

- **지우기는 되돌릴 수 없습니다.** 잠시 내리고 싶은 교육 실적은 '공개'를 끄세요.
- 사진은 올릴 때 자동으로 줄어듭니다(긴 쪽 1600px). JPG·PNG·WEBP·GIF만 됩니다.
- 다 쓰면 오른쪽 위 **로그아웃**을 눌러 주세요(공용 컴퓨터라면 꼭).

## 교육 문의 게시판 (`/inquiry-board`)

- 누구나 **이름 + 글 비밀번호**로 로그인 없이 글을 씁니다. 글 비밀번호로 보기(비밀글)·고치기·지우기를 합니다.
- **비밀글**이 기본입니다. 비밀글은 목록에서 제목도 가려지고, 글쓴이(글 비밀번호)와 관리자만 볼 수 있습니다.
- 답변이 달린 글은 글쓴이가 고칠 수 없습니다(지우기는 가능).
- 글 비밀번호는 되돌릴 수 없게(PBKDF2 해시) 저장되어 관리자도 알 수 없습니다. 잊었다면 새 글로 남기도록 안내해 주세요.
- 스팸 막기: 같은 사람 10분 3개·하루 10개, 사이트 전체 1시간 60개, 링크 2개까지, 숨은 함정 칸, 글 비밀번호 5번 틀리면 15분 잠금.

### (권장) 자동 입력 방지 Turnstile 켜기 — 무료, 카드 필요 없음

설정하지 않아도 게시판은 동작하지만, 광고 로봇을 더 잘 막으려면 켜 주세요.
1. 대시보드 왼쪽 **Turnstile** → **Add widget**
   - Widget name: `KAEC 문의 게시판`, Hostnames: `kaec.kr`, `www.kaec.kr`, Widget mode: **Managed**
2. 만들어지면 **Site Key**와 **Secret Key**가 나옵니다.
3. **kaec-official** 사이트 설정에 넣습니다 (Production).
   | 이름 | 종류 | 값 |
   |---|---|---|
   | `TURNSTILE_SITE_KEY` | Variable(일반) | Site Key |
   | `TURNSTILE_SECRET_KEY` | **Secret** | Secret Key |
   - Secret Key는 터미널에서 직접 넣어도 됩니다: `npx wrangler@4 pages secret put TURNSTILE_SECRET_KEY --project-name kaec-official`
4. 다시 배포(Deployments → 최신 배포 → Retry deployment)하면 글쓰기 화면에 확인 상자가 나타납니다.

## 개발자용 메모

- 로그인: `functions/api/admin/login.ts` · `logout.ts` → `server/adminAuth.ts`
  - 세션 쿠키 `kaec_admin` = `만료시각.HMAC` (HttpOnly · Secure · SameSite=Strict, 24시간)
  - HMAC 키는 `ADMIN_PASSWORD`에서 만들어지므로, 비밀번호를 바꾸면 모든 세션이 끊깁니다.
  - 실패 기록: D1 `admin_login_attempts` (IP별 15분에 5회 → 15분 잠금)
- 권한 확인: `functions/api/admin/_middleware.ts` (변경 요청엔 `X-KAEC-Admin: 1` 헤더 필수 → 다른 사이트에서 위조 요청 불가)
- 저장 API: `functions/api/admin/content/[table].ts` (쓰기 가능: `news`, `education_records`, `consulting_records`)
- 사진: `functions/api/admin/upload.ts` → D1 `media`, 공개 읽기 `functions/api/media/[[path]].ts` (엣지 캐시)
- 표 만들기: `migrations/0002_admin_media.sql`, `migrations/0003_inquiry_board.sql` (2026-11-24 실제 DB에 적용 완료, API도 없으면 자동 생성)
- 게시판 API: `functions/api/inquiries/` (목록·글쓰기·보기/고치기/지우기·설정), 관리 `functions/api/admin/inquiries.ts`, 공통 `server/inquiry.ts`
- 화면: `/cms` = `src/pages/AdminCenter.tsx`, 칼럼 편집기 = `src/pages/CeoColumnWrite.tsx`
- 로컬 시험: `.dev.vars`(git 제외)에 `ADMIN_PASSWORD=시험용값` → `npm run build` → `npx wrangler@4 pages dev dist`
  - `ADMIN_DEV_BYPASS=1`을 넣으면 localhost에서만 로그인 없이 통과(실제 주소에서는 무시)
- 나중에 카드를 등록하면 Cloudflare Access(이메일 코드 로그인)·R2로 옮길 수 있습니다.

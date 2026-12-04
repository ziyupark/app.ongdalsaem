# 출시 체크리스트 (v1.0.0)

- 작성일: 2026-11-30 · 기준: [review-audit.md](../review-audit.md)(2026-11-26) 이후 코드
- ☐ = 운영자가 직접 할 일 · 🛠 = 코드 수정이 필요한 일(요청하면 처리)

## 1. 출시를 막는 것 (먼저)

| | 할 일 | 왜 |
|---|---|---|
| ✅ / ☐ | 법률 문서 자리표시자: 운영자 성명 · 시행일(2026.12.07) · 서버 리전(대한민국 서울) · Sentry 리전(미국) · 받는 자 연락처 · 가이드라인 링크 채움(2026-12-03). 위치 약관 1조는 사업자등록 없이 출시해 운영자 이메일만 둠 · ✅ Sentry 보관 기간 확인(2026-12-03: Developer 무료 + Business 체험 ~12/13 → 체험 중 최대 90일, 끝나면 30일 — 방침의 "최대 90일" 안) | 비어 있으면 문서로 효력이 없음 |
| ✅ | 법률 문서 10개를 Notion에 올리고 공개 링크 받기(아래 3번) — 2026-11-30 완료 | 링크가 없으면 앱에 "Coming before launch"가 떠서 리젝트(5.1.1 · 2.1) |
| ✅ | 받은 링크를 `src/lib/legal.ts`의 `LEGAL_URLS`에 넣기 + 이용약관 6조 4항 가이드라인 링크(2026-12-03) | 위와 같음 |
| ☐ | ✅ **사업자등록** 완료(2026-12-03 처리 완료 · 등록증은 홈택스에서 출력). ✅ **위치기반서비스사업 신고** 제출(2026-12-04 · 사업자등록증 · 등록면허세 면세 내역 · 사업계획서 첨부, 처리 상태는 lbsc.kr 민원 내역) ☐ 수리 대기. 신고 방법:(방송미디어통신위원회 · 위치정보법 제9조 — 사업자등록증 첨부). 위치정보지원센터 lbsc.kr에서 양식 · 온라인 민원 신청(수리까지 최대 약 2주). 소상공인 특례(제9조의2 — 사업 개시 후 1개월 안 신고)를 쓰려면 중소기업현황정보시스템 sminfo.mss.go.kr에서 소상공인 확인서(약 1주). ☐ 신고 후 위치 약관 1조에 상호 · 사업장 주소 · 연락처 · 신고 번호 · 신고일 넣기(ko · en · Notion) | 미신고 시 과태료 · 형사처벌 대상 |
| ✅ | **위치정보 이용 · 제공사실 확인자료 자동 기록(6개월 보관)** — 2026-11-30 만듦(`location_access_log`). 마이그레이션 적용 · Edge Function 3개 재배포 필요 — — 위치 약관 4조 3항에 적었지만 서버에 기록하는 곳이 없음. 만들거나, 법률 검토 후 문구를 고침 | 위치정보법 제16조 의무 |
| ✅ | 1.2 Sign in 동의 문구 9개 언어(`signIn.agreeAge · agreeTerms`, 2026-12-03 — agreeTerms에 위치기반서비스 이용약관 추가 · 법적 줄에 Location Terms 링크) | 개발 원칙 8번 · v1 출시 언어 = English · 한국어 |
| ☐ | 법률 전문가 검토(초안은 코드에서 확인한 사실로 썼음) | 권장 |

## 2. 서비스 · 계정 준비

| | 할 일 |
|---|---|
| ✅ / ☐ | ✅ 원격 DB에 `supabase/migrations/` 전부 적용(마지막 `20261206000000_location_access_log.sql` — 테이블 · `log_location_use` 확인, 2026-12-03). ✅ Edge Function 재배포 확인(2026-12-03 `location_access_log` 25건 — weather · reverse_geocode · post_area 기록됨) · ✅ `places_cache` 삭제(20261207000000) · ✅ 함수 비밀 값 OpenWeather · Resend · REPORT_EMAIL_TO 있음 · Google Places 키 삭제됨(2026-12-03). ✅ Apple 비밀 값 `APPLE_TEAM_ID` · `APPLE_KEY_ID` · `APPLE_PRIVATE_KEY` 설정 · `apple-token` · `delete-account` 배포 — Apple 로그인 때 `apple_tokens`에 저장되는 것 확인(2026-12-03). ✅ 계정 삭제 후 `apple_tokens` 0건 확인(2026-12-03, Apple 토큰 취소 · 심사 5.1.1(v)) · ✅ Cron `purge-location-access-log` 있음(2026-12-03) |
| ☐ | Supabase Auth › Providers: Apple(Services ID · 키) · Google(iOS · Android · Web 클라이언트 ID) — **Android는 Play 앱 서명 키의 SHA-1**을 Google Cloud OAuth 클라이언트에 등록(업로드 키 SHA-1만 있으면 스토어 설치본에서 Google 로그인이 실패) |
| ✅ | (2026-12-03 확인: TestFlight 1.0.0(27)이 Supabase에 연결 · Sentry에 세션 70 · 릴리스 18–27 들어옴, 크래시 0) EAS › Environment variables(production): `EXPO_PUBLIC_SUPABASE_URL` · `EXPO_PUBLIC_SUPABASE_ANON_KEY` · `EXPO_PUBLIC_SENTRY_DSN` · 비밀: `SENTRY_ORG` · `SENTRY_PROJECT` · `SENTRY_AUTH_TOKEN`. `EXPO_PUBLIC_DEV_TEST_*`은 **넣지 않음** |
| ✅ / ☐ | ✅ 신고 알림 메일(Resend) 도착 확인(2026-12-03, 보내는 주소 onboarding@resend.dev — 계정 주인 주소로만 감). ✅ 휴대폰 메일 알림 켬(2026-12-03) |
| ✅ / ☐ | ✅ `banned_terms` 104개 · `foods` 98개 들어 있음(2026-12-03). ☐ Tables 등 빈 화면에 첫 콘텐츠 올려 두기(심사 때 미완성으로 보이지 않게) |
| ✅ / ☐ | ✅ Apple Developer Program 가입(TestFlight 배포 중). ✅ **EU 배포함** → **DSA 거래자(trader)** 신고 제출(2026-12-03, 주소 확인 = 사업자등록증 · Apple 인증 대기 — 인증 전까지 EU에서만 미노출). ☐ 인증 뒤 앱 정보 › App Store 규정 및 허가 › DSA → **거래자 앱** 저장(인증 전에는 저장 버튼 비활성)(사업자등록 했음 — 상호 · 주소 · 전화 · 이메일이 EU 스토어에 공개됨). ✅ 판매 국가: 전체 − 중국 본토 · 러시아 · 벨라루스 · 인도네시아(2026-12-03). Google Play Console(1회 $25)은 Android 때 |

## 3. 법률 문서 Notion 게시

1. Notion › 왼쪽 아래 **Import** › **Text & Markdown** › 묶음의 `.md` 파일 10개 선택(또는 zip 그대로)
2. 각 페이지의 자리표시자를 채운다(1번 표 첫 줄)
3. 페이지마다 오른쪽 위 **Share › Publish › Publish** → "Allow editing · comments · duplicate as template"은 끔 → 링크 복사
4. 링크 10개(ko 5 · en 5)를 보내 주면 `LEGAL_URLS`에 넣는다
5. App Store Connect › 앱 정보: 개인정보처리방침 URL = privacy(en), 지원 URL = help(en). Play Console: 개인정보처리방침 URL 같은 주소 + **계정 삭제 URL**(Play 필수 — help 페이지의 "계정을 삭제하고 싶어요" 항목 링크를 쓰거나, 메일로 삭제 요청하는 방법을 help에 적어 둠)
6. 문서를 고치면 Notion에서 바로 고치고(링크는 그대로), 같은 내용을 `docs/legal/`에도 반영한다

## 4. 스토어 정보

| | App Store Connect | Google Play Console |
|---|---|---|
| ✅ 개인정보 | ✅ 2026-12-03 입력 완료(`docs/guides/app-privacy-labels.md`) · 개인정보처리방침 URL 입력. "앱 개인정보" = `app.json` `NSPrivacyCollectedDataTypes`와 같게(크래시 데이터 = 사용자와 연결 안 됨) | 데이터 보안(Data safety) 양식 — 같은 항목 · 전송 암호화 예 · 계정 삭제 가능 예 |
| ✅ / ☐ 연령 | ✅ 연령 등급 설문 완료(2026-12-03): 16+(173개 국가) · 브라질 A16 · 대한민국 15+. 앱 가입 기준 만 14세 이상보다 높아서 문제없음 | 콘텐츠 등급(IARC) · 대상 연령 14세 이상 |
| ✅ 스크린샷(2026-12-03) | iPhone 6.9″(필수) · 영어 · 한국어 이름 · 부제 · 설명 · 키워드 | 휴대전화 스크린샷 · 512 아이콘 · 1024×500 그래픽 |
| ✅ 심사 메모(2026-12-03) · 스토어 문구 ko · en 입력(2026-12-03, `docs/guides/store-listing-ko.md` · `-en.md`) | "Sign in with Apple로 바로 이용 가능", 신고 · 차단 위치 설명 | 로그인 필요 앱 → 테스트 계정 안내 |
| ✅ 보안(2026-12-03) | 비밀 값 · RLS(41개 테이블) · Edge Function 인증 점검 · CLAUDE.md 보안 규칙 · GitHub Dependabot · Secret Protection · CodeQL 켬. ✅ Supabase Security Advisor(2026-12-03): 경고 1건 `food_eaten_counts` Security Definer View — 의도된 것(공개 · 본인 음식의 개수만 내보냄, invoker로 바꾸면 남의 기록을 못 세어 개수가 깨짐). 1.0.1에서 함수로 바꿔 경고 없앨 수 있음 | — |
| ✅ / ☐ 권한 | — | 2026-12-03 `app.json`에서 뺌(`blockedPermissions`): `ACCESS_FINE_LOCATION` · `WRITE_EXTERNAL_STORAGE` · `READ_MEDIA_VIDEO` · `READ_MEDIA_AUDIO`. 남김: `READ_EXTERNAL_STORAGE`(Android 12 이하 사진 목록에 필요) · `READ_MEDIA_IMAGES`(공유 화면의 앱 자체 사진 목록) · `ACCESS_MEDIA_LOCATION`(사진 촬영 위치로 날씨 · 동네). ☐ Play Console › 앱 콘텐츠 › **사진 · 동영상 권한 신고**에 사용 이유 적기(또는 시스템 사진 선택기로 바꾸면 신고 불필요 — 🛠 코드 수정) |

## 5. 빌드 · 제출 순서

iOS
1. `eas build --platform ios --profile production` (빌드 번호 자동 증가)
2. `eas submit --platform ios --profile production` → TestFlight 내부 테스트로 실제 기기 확인(비행기 모드 · 위치 거부 · 계정 삭제 · 신고 · 푸시) — ✅ 2026-12-03 완료(한국어 · 언어 전환 · 지도 앱 항목 없음 · 위치 거부 · 비행기 모드 · 신고 · 차단 · 푸시 · 계정 삭제)
3. App Store Connect에서 빌드 선택 → 심사 제출, 출시 방식 = **수동 출시**(승인 후 원하는 때 공개) — ✅ 2026-12-03 제출(새 빌드: 위치 약관 동의 · 옹달샘 아이콘)

Android
1. `eas build --platform android --profile production` (.aab)
2. 첫 업로드는 Play Console에서 직접(이후 `eas submit`은 서비스 계정 키 필요)
3. **개인 개발자 계정은 비공개 테스트에 테스터 12명 이상 · 14일 연속 참여**해야 프로덕션 신청 가능 — 가장 오래 걸리니 먼저 시작
4. 비공개 테스트 → 프로덕션 신청 → 검토

## 6. 출시 후

- Sentry에서 첫 며칠 크래시 확인 · 신고 큐 매일 확인
- **Supabase Pro 요금제(월 $25)로 변경** — 출시 후로 미룸(2026-12-03). 그때까지 무료 요금제: 1주일 요청 없으면 일시 정지 · 자동 백업 없음 · 사진 저장 1GB · 전송량 월 5GB. Supabase › Usage에서 Storage · Egress를 매주 보고 70~80%가 되기 전에 바꿈
- 법률 문서를 바꾸면 시행 7일 전(중요 변경 30일 전) 앱 안에 알림 · `CONSENT_VERSION`(`src/lib/signInConsent.ts`) 갱신
- 남은 낮은 위험(review-audit 11번): 375pt iPhone에서 일본어 탭 라벨 1pt 넘침 — 일본어는 v1에 열리지 않아 해당 없음(일본어를 열 때 확인)

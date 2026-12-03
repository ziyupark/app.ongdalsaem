# CHANGELOG — ongdalsaem 디자인

디자인 버전별 변경 요약이다. 본문 문서에는 최종 상태만 적고, 무엇이 바뀌었는지는 여기에만 남긴다. 새 변경은 맨 위에 추가한다.

## v1.8.8 — 2026-11-29

- **앱 아이콘 교체: 도토리 → 옹달샘(Figma 1390:11022)**: `assets/icon.png`(iOS 1024) · `favicon.png`. Android adaptive 아이콘 · 스플래시 이미지는 그대로
- **법률 문서 시행일 2026.12.31 → 2026.12.07(앱 변화 없음)**: 위치기반서비스사업 신고 수리 예정일(월)에 맞춰 출시를 앞당김 — 이용약관 · 개인정보처리방침 · 위치 약관 · 가이드라인 시행일 · 최종 수정일(ko · en · Notion 8쪽), legal README · 출시 체크리스트
- **영문 이름 Ziyu Park → Jiyu Park(앱 변화 없음)**: en 개인정보처리방침(보호책임자 · GDPR 관리자) · en 위치 약관(운영자 줄 · 관리책임자) · legal README — docs · Notion
- **법률 문서 운영자 표기 = 상호 펠릭스고(Felixgo)(앱 변화 없음)**: 이용약관 · 개인정보처리방침 · 위치 약관 첫 문단(ko · en · Notion) 박지유/Ziyu Park → 펠릭스고(Felixgo). 위치 약관 1조 운영자 줄 · GDPR 관리자 줄은 "대표 박지유 / Representative: Ziyu Park" 함께 표기. 개인정보 보호책임자 · 위치정보 관리책임자 성명은 박지유 그대로(법정 기재). 스토어 저작권 = 2026 Felixgo
- **개인정보처리방침(en)에 10조 EEA · UK · 스위스 이용자(GDPR) 추가(앱 변화 없음)**: 관리자 · 처리 근거(계약 · 동의 · 정당한 이익 · 법적 의무) · 국외 이전(한국 적정성 결정 · SCC/DPF) · 권리 · 감독기관 민원 · 자동화된 결정 없음 — docs · Notion. EU 배포함 · 판매 국가에서 중국 본토 · 러시아 · 벨라루스 · 인도네시아 제외 권장
- **1.2 Sign in 동의에 위치기반서비스 이용약관 추가**: `signIn.agreeTerms` = "[Required] I agree to the Terms of Use, Privacy Policy and Location-Based Service Terms." / "[필수] 이용약관, 개인정보처리방침, 위치기반서비스 이용약관에 동의합니다."(9개 언어 · i18n-src). 법적 줄에 **Location Terms** 링크 추가(새 키 `signIn.comma` · `signIn.location`, `and` 문구 조정). 동의 기록 문구 버전 `CONSENT_VERSION` 2026-11-29 → 2026-12-03(`terms_privacy` 칸이 위치 약관 동의까지 포함). 위치기반서비스 사업계획서 5번 동의 항목도 맞춤
- **위치기반서비스 사업계획서(앱 변화 없음)**: `docs/guides/location-business-plan.pdf`(원본 `.html`) — 상호 펠릭스고(Felixgo) · 실제 위치 수집 방식(대략적 위치 · 사진 촬영 위치) · 보유 기간 · Supabase 서울 · OpenWeather · BigDataCloud · 보호조치 · v1 무료 광고 없음
- **iOS 개인정보 매니페스트에서 건강(Health) 삭제**: 식단 · 알레르기는 기기에만 저장(마이그레이션 20261204000000)이라 수집 항목이 아님 — `app.json` `NSPrivacyCollectedDataTypes` 12 → 11개. App Store Connect 앱 개인정보 입력값 `docs/guides/app-privacy-labels.md` 추가
- **근처 식당(2.4 · 2.4b · 장소 상세) 코드 삭제**: `app/nearby.tsx` · `app/place.tsx` · `src/services/places.ts` · `src/lib/mapApps.ts` · Edge Function `supabase/functions/places-nearby` · `react-native-maps` 패키지 · `app.config.ts`의 지도 앱 URL 스킴(nmap · kakaomap · comgooglemaps) 삭제. 설정 9.1의 **지도 앱(Directions app) 항목 삭제**(이 화면들에서만 썼음). 문구 키 `nearbyPlaces.*` · `mapApps.*` · `settings.mapApp` · `place.ateHere/copied/copy/directions/source/viewInApp/walkLine` 삭제(9개 언어 · i18n-src). 문서: 02-home 2.4 삭제 · 99-removed 표 · 05-behavior 6.3 · 03-ia 이동 표 · 06-data-model 위치 기록 · 02-components Place Card. 새 마이그레이션 `20261207000000_drop_places_cache.sql` — `places_cache` 테이블 · 주간 정리 cron `places-cache-cleanup` 삭제
- **법률 문서에서 Google Places 제거(앱 변화 없음)**: v1에 근처 식당 찾기(2.4)를 여는 버튼이 없어 Places API를 부르지 않음 — 개인정보처리방침 1조 위치 목적 · 4조 받는 자 표의 Google Places 행, 위치 약관 2조 3호(근처 식당 · 장소 찾기) · 4조 1항 · 5조의 장소 조회 · Google LLC 삭제(ko · en · Notion). Google 로그인 행과 Google 연락처는 그대로. 스토어 문구에서도 근처 식당 삭제
- **App Store 스토어 정보 한국어 · 영어(앱 변화 없음)**: `docs/guides/store-listing-ko.md` · `store-listing-en.md` 추가 — 이름 · 부제 · 프로모션 텍스트 · 설명 · 키워드
- 법률 문서: 사업자등록 없이 출시하기로 해 위치 약관 1조(ko · en · Notion)의 신고 번호 · 사업장 주소 · 대표 연락처 자리를 빼고 운영자 이메일만 남김. 체크리스트의 위치기반서비스사업 신고는 보류(⚠️)로 바꿈
- **v1 출시 언어 English → English · 한국어**: `LAUNCHED_LANGUAGES = [en, ko]` — 기기 언어가 한국어면 한국어, 9.6에서 한국어 선택 가능(나머지 7개는 Coming soon 그대로). 한국어 번역은 1,210개 키 모두 있음. `app.json` `locales`(iOS 권한 문구 · 스토어 언어)를 en · ko만 남김(`locales/*.json` 파일은 유지)
- **1.2 Sign in 동의 문구 9개 언어 · 법률 문서 정리**: `signIn.agreeAge · agreeTerms`를 ko · es · pt-BR · id · ja · th · vi · zh-TW에 추가(전: 영어만, 다른 언어는 en 대체). 이용약관 6조 4항에 가이드라인 페이지 링크(ko · en). 도움말 en을 ko에 맞춤 — 이름은 온보딩에서 정함 · 사진 최대 10장 · 답장 7일 안에. 출시 체크리스트를 사업자등록 전 · 후로 나눔
- **개인정보처리방침 4조 받는 자 연락처(앱 변화 없음)**: 8개 업체의 개인정보 문의 연락처를 각 사 개인정보처리방침에서 확인해 채움(ko · en · Notion, 2026-12-03 기준)
- **법률 문서 시행일(앱 변화 없음)**: 이용약관 · 개인정보처리방침 · 위치 약관 · 가이드라인 시행일 = 2026.12.31 / December 31, 2026(ko · en · Notion 8쪽)
- **법률 문서 Notion → docs 동기화(앱 변화 없음)**: 운영자 성명 = 박지유 / Ziyu Park(문서 10개 · Notion). 사진 촬영 위치 문구 영어 번역(en privacy 1조 · location 3조 2항, 4조 2항 지역 구역 크기). 운영자가 Notion에서 직접 고친 내용을 `docs/legal/` ko · en에 그대로 반영 — 처리 근거(개인정보보호법 제15조 · 제28조의8), 받는 자 연락처, 열람 · 삭제 제한, 위치 약관 사업자 정보 · 무료 · 무과실 면책 · 방송미디어통신위원회, 이용약관 변경 거부 의사 · 게시물 책임 · 책임 한계, 가이드라인 · 도움말 문구
- **개인정보처리방침 서버 리전(앱 변화 없음)**: Supabase 리전 = ap-northeast-2 → 4조 표 `[서버 리전 국가]` = 대한민국(서울), 본문 "주 서버는 대한민국, 그 밖의 업체는 국외 이전"으로 고침(ko · en · Notion)
- **1.2 Sign in 배경([1207:10884](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1207-10884))**: 아래 풍경 이미지(Rectangle 22)와 그 위 끝 페이드 삭제. 아래 흰 글로 y 236–625 · 블러 103.3 → **y 318–640 · 블러 97.85**(1350:21202, LaunchBackdrop `GLOWS_SIGN_IN` — 같은 배경을 쓰는 1.3 · 1.3b · 1.3c · 1.5에도 적용). 버튼 · 약관 · 체크박스 위치는 그대로
- **Android 권한 정리 · 사진 촬영 위치 문서화(보이는 변화 없음)**: `app.json` Android에서 쓰지 않는 `ACCESS_FINE_LOCATION` · `WRITE_EXTERNAL_STORAGE` · `READ_MEDIA_VIDEO` · `READ_MEDIA_AUDIO`를 `permissions`에서 빼고 `blockedPermissions`에 추가(플러그인이 다시 넣지 못하게). 개인정보처리방침 1조(ko)와 위치 약관 3조 2항(ko)에 "게시할 사진의 촬영 위치를 읽어 날씨 · 동네를 정함 · 대략적 위치로만 씀 · 업로드 파일에서 위치 정보 지움" 추가, 위치 약관 4조 2항 지역 구역 크기를 실제대로(게시물 약 1km · 질문 약 5km). en은 운영자가 따로 번역
- **위치정보 이용 · 제공사실 확인자료 자동 기록(보이는 변화 없음)**: `location_access_log`(마이그레이션 20261206000000) — 누가 · 무엇에 · 누구에게 · 언제(좌표 없음). 날씨 · 대기질 · 근처 장소 Edge Function, 오늘의 추천 푸시, 게시물 · 질문 · 투표 지역 칸 · 푸시 좌표 저장(트리거), 앱의 BigDataCloud 지역 이름 조회(RPC `log_location_use`)에서 기록. 6개월 지나면 매일 삭제(pg_cron), 위치 사용을 끄면 기록과 푸시 좌표 바로 삭제, 계정 삭제 시 같이 삭제. 위치 약관 4조 1 · 3항 · 5조와 개인정보처리방침 4조(BigDataCloud · 호주 추가)를 실제 동작에 맞춤 — 기기에서 BigDataCloud로 보내는 지역 이름 조회와 푸시용 반올림 좌표 보관이 문서에 빠져 있었음
- **법률 문서 링크 연결**: 9.8 Help & policies · 1.2 Sign in 약관 링크가 Notion 공개 페이지를 엶(`LEGAL_URLS` ko · en 10개) — "Coming before launch" 시트가 더 이상 안 뜸
- **법률 문서 · 출시 체크리스트(앱 변화 없음)**: 개인정보처리방침 4조 국외 이전 표에 Sentry(Functional Software, Inc. · 미국 · 크래시 정보 · 최대 90일) 추가(ko · en) — 크래시 리포트를 넣고 빠져 있었음. `docs/legal/README.md`에서 이미 만든 만 14세 확인 항목 삭제, Sentry 리전 · 가이드라인 링크 확인 항목 추가. `docs/guides/release-checklist.md` 새로 씀
- **1.2 Sign in 필수 동의 체크박스 2개(Figma 1207:10884 · Checkbox 1366:905)**: 법적 문구 · 데이터 출처 아래 "[Required] I am 14 years of age or older." · "[Required] I agree to the Terms of Use and Privacy Policy." — 둘 다 체크해야 Apple · Google 버튼이 켜짐. 로그인마다 `sign_in_consent_log`에 기록(마이그레이션 20261205000000, 실패 시 로그아웃). 버튼 묶음 Home Indicator 위 142 → **168**, 법적 블록은 따로 Home Indicator 위 14. Checkbox 컴포넌트 22 · bg/primary → **18 · bg/inverse**, 간격 10 → 8. 문구는 영어만(`signIn.agreeAge · agreeTerms`, 다른 언어는 en 대체). Dev 버튼은 왼쪽 위로
- **홈 피드 사진 여러 장 = 옆으로 넘기기**: 첫 사진 한 장만 보이고 카운터는 "1 / n"으로 고정이었다 → 7.1처럼 가로 페이징(카운터가 넘긴 사진을 따라감, 탭 = 7.1). 코드 `FeedPost` `photos`
- **1.3c 제목 변경(Figma 1359:10506)**: "Anything you / stay away from?" → **"Anything we should / know about your diet?"**(`diet.setupTitle`, 9개 언어). 본문은 그대로
- **1.3 Name & photo 키보드 · Continue · 커서 · 그림자**: Continue는 자리 고정(키보드가 위로 올라와 가림, 키보드 위로 따라 올라가지 않음) · 작은 화면에서 키보드가 이름 칸을 가리면 아바타 · 이름 칸만 키보드를 따라 올라감(이름 칸 아래 = 키보드 위 16) · 처음엔 꺼짐 → 이름을 적고 키보드 › 를 누르면 키보드가 내려가며 켜짐(키보드 › 가 바로 다음 화면으로 넘기지 않음). 이름 칸 커서 = 칸이 그리는 border/focus 막대, 글자 끝에서 계속 깜빡임(키보드가 내려가도). 그림자 = Figma 1350:21122와 같은 0 0 21.2 0(CSS식 `boxShadow` — 예전 iOS shadow는 20 % 흰 면 때문에 거의 안 보였음)
- **온보딩 Continue 활성 조건**: 1.3 Name = 이름 1자 이상 · 1.3b Taste = 칩 1개 이상 · 1.5 Daily pick time = 휠을 움직이거나 시간을 탭(시간 줄 탭 추가) · Skip은 그대로(항상 켜짐)
- **식단 · 알레르기 = 기기에만 저장(운영자는 건강 정보를 수집하지 않음)**: `profiles.diet · allergies · custom_diet · custom_allergies` → AsyncStorage `ongdalsaem.dietPrefs`(계정 삭제 시 지움), 서버 컬럼은 마이그레이션 20261204000000에서 삭제. 1.3c 동의 박스 2개 삭제(Figma 1363:21586도 삭제) — Continue 항상 켜짐. 개인정보처리방침: 식단 · 알레르기 수집 항목과 "민감정보 별도 동의" 문장 삭제, 게시물에 직접 적은 건강 정보는 공개될 수 있다는 안내 추가. 이용약관 5조 3항: 추천 · 레시피는 참고용 · 알레르기 판단은 이용자 몫 면책 문구로 보강
- **위치 허용 직후 바로 전환(한 번 더 누를 필요 없음)**: 시스템 창에서 허용한 직후 iOS가 아직 위치를 못 잡아 첫 요청이 실패하면 "위치 없음"으로 끝나 버튼을 다시 눌러야 했다 → 0.8초 뒤 한 번 더, 그래도 없으면 마지막으로 알려진 위치를 씀(`requestDeviceLocation`) — 홈 2.5 · 커뮤니티 · 질문 · 1.2 모두
- **1.3 Name & photo에 Continue 버튼 · 풍경 크기 조정(Figma 1350:21020)**: 아래 고정 Button Primary L "Continue" 추가(키보드 위로 올라감) · 풍경 이미지 188.64 % × 67.27 % at 43.2 % → **254.2 % × 90.65 % at −15.53 % / 9.38 %**, Fade = 박스 y 76부터 150(투명 → bg/default)
- **1.3 이름 칸 커서 깜빡임**: 화면이 열리면 "Your Nickname" 칸에 바로 포커스(키보드 · 커서 border/focus)
- **1.3b Taste 버튼 = 1.3c와 같은 Chip**: 2열 취향 카드(아이콘 · 체크 원) → Chip 6:245 줄바꿈 목록(gap 8, 선택 = 검정) — Figma 1350:21208도 같이 바꿈
- **01 온보딩 새 디자인(Figma 59:2359)**: **1.3 Name & photo** 추가(1350:21020 — "Hello," + 이름 칸, 아바타 사진, Skip = 자동 username 유지) · 1.3b Taste 1350:21208 · 1.3c Diet 1359:10495 · 1.5 1359:10635(1.3c · 1.5는 새로 그림). 배경 = 지금 날씨 무드(1.2와 같은 하늘 · 모션), 단계 표시 Overline 삭제(`taste/diet/notify.step` 키 삭제, `name.*` 9개 언어 추가). 위치 권한은 1.2에서만 묻는다(1.3c는 묻지 않음). 1.2 하단 법적 문구 · 데이터 출처 두 줄 간격 10 → **2**(1343:20957)
- **1.4 Location 화면 삭제**: 위치 권한은 1.2 Sign in에서 이미 묻기 때문에 온보딩의 위치 단계를 뺌. 식단 단계 Continue / Skip 때 권한 결과로 도시(또는 위치 꺼짐)를 조용히 저장하고 바로 1.5로. 단계 표시 STEP n OF 3 → **OF 2**(9개 언어), `location.*` 문구 키 삭제
- **크래시 리포트 = Sentry(보이는 변화 없음)**: `@sentry/react-native` ~8.28(Expo 플러그인 · `metro.config.js`) — 오류 · 네이티브 크래시만(성능 추적 · 세션 리플레이 · 사용자 정보 없음, `sendDefaultPii: false`). 개발 빌드와 `EXPO_PUBLIC_SENTRY_DSN`이 빈 빌드는 보내지 않음(`src/lib/sentry.ts`). 소스맵 업로드는 production EAS 빌드만(development · preview는 `SENTRY_DISABLE_AUTO_UPLOAD`). 개인정보 매니페스트에 크래시 데이터(연결 안 됨 · 추적 아님) 추가 — **네이티브 다시 빌드 필요**
- **성능(보이는 변화 없음)**: 홈 피드 게시물을 가상화 목록(FlatList)으로 — 화면 밖 게시물은 내렸다가 다시 그림(내 도토리 · 저장 표시는 유지). 홈 · 타이머 · 프로필 · 커뮤니티 · 태그 · 나라 · 명절 · 7.1의 wash 스크롤을 UI 스레드에서 처리. 날씨 모션의 transform · opacity가 Shadow Tree commit을 건너뜀(Reanimated `*_SYNCHRONOUSLY_UPDATE_UI_PROPS`, `package.json` — **네이티브 다시 빌드 필요**). `console.*`는 개발 빌드에서만
- **6.1–6.3 프로필 탭 글자색이 스크롤을 따라감**: 스크롤로 wash가 옅어져도 흰 글자로 남아 밝은 배경에 묻혔다 → 남은 wash 세기(10단계)로 잉크를 다시 골라 배경이 밝아지면 검정 · 회색으로 바뀜(`useScreenInk(at, fade)`)
- **5.1 큰 링 시간 · 음식 이름 글자색 = 헤더 날씨 제목과 같음**: 항상 fg/default(밤 배경에서 검정이라 안 보임) → 헤더 제목과 같은 wash 잉크 — 밤 배경이면 흰색. 끝남 배지 Overline도 같은 잉크의 muted. 아래 Running 카드 글자는 그대로
- **6.1–6.3 프로필 탭 글자(Dishes · Diary · Saved)색 = 헤더 날씨 제목과 같음**: 항상 fg/default · fg/muted(밤 배경에서 검정이라 안 보임) → 헤더 제목과 같은 wash 잉크(선택 strong · 미선택 muted) — 밤 배경이면 흰색
- **4.1 Explore · 4.4 Table 탭 제목 글자색 = 헤더 날씨 제목과 같음**("Today’s Pick" · "Neighbor’s Table"): 항상 fg/default(밤 배경에서 검정이라 안 보임) → 헤더 제목과 같은 wash 잉크 — 밤 배경이면 흰색(fg/on-photo), 아니면 fg/default
- **탭바 활성 알약 = 눌린 옅은 회색 glass**: bg/accent-subtle 82 % + glass/stroke-strong + Elevation/1(떠 있는 칩, 배경과 구분이 잘 안 됨) → fg/default 7 % 회색 glass + 0.5 fg/default 8 % 테두리 + 위 안쪽 그림자 + 아래 흰 하이라이트, 그림자 없음(눌린 느낌). Figma에는 아직 없음
- **5.1 큰 링 진행 호 = 오렌지 glass**(단색 Gradient/Dusk → 같은 두께 19 그대로, Gradient/Dusk 88 %로 살짝 비침 + 위쪽 흰 광택(30 % → 55 % 높이에서 0) + 바깥 가장자리 0.75 흰 테두리 50 %). 끝난 상태(검정) · Running 카드 작은 링은 그대로. 코드 `TimerRing` `glassArc`. Figma에는 아직 없음
- **6.1 · 6.2 프로필 아바타 테두리 = 흰색 glass**(4.4 Table 접시와 같음): 1.2 bg/subtle → 흰색 glass 6(static/white 60 %) + 1 glass/stroke-strong 가장자리. 전체 88 그대로, 사진 76
- **6.1 · 6.2 프로필 날씨 제목 위치 = 다른 탭과 같게**: 검색 버튼을 없앤 뒤 제목 줄 폭이 넓어져 제목 크기 · 위치가 달라 보였다 → 프로필에도 검색 버튼 자리(빈 40)를 남겨 Home · Community · Timer와 같은 폭 · 같은 자리
- **4.4 Table 접시(Plate) 테두리 = 흰색 glass**: bg/default 6 → 흰색 glass(static/white 60 %) 6 + 1 glass/stroke-strong 가장자리(Elevation/1 그대로)
- **4.4 제목 "Neighbors’ Table" → "Neighbor’s Table"**(en만, 다른 언어는 그대로)
- **카드 glass 다시 조절**(Weather Card · Air quality · 프로필 카드 · Neighbors’ Table — 공통 `CardGlass`): 틴트 glass/surface 88 % → 시스템 글래스 22 % · 블러 대체 55 + 66 %(하늘이 더 비침), 위쪽 흰 빛(22 % → 45 % 높이에서 0) 추가, 테두리 bg/subtle → **glass/stroke-strong**, 다크 모드 블러 = dark. Air quality 문구 상자 흰색 10 % → **20 % + hairline glass/stroke 테두리**
- **카드 구분선 두께 0.22 → hairline(기기 1픽셀)**: 0.22 높이 View는 레이아웃 반올림으로 0픽셀이 되어 Air quality에서 안 보였다(Refresh 테두리는 border라 해당 없음)
- **5.1 Add Timer 버튼 = 검정**: bg/subtle + border/default · fg/default → bg/primary · fg/on-primary(다크 모드에서는 흰 버튼 + 검정 글자)
- **4.4 Table 카드 = 리퀴드 글래스**: bg/subtle → Weather Card와 같은 `GlassSurface`(glass/surface) + 1 bg/subtle 테두리. 문구 "Neighbors' Table" · "Today's table" · "Yesterday's table"(en)의 곧은 따옴표 ' → **’**(앱 다른 문구와 같게)
- **카드 구분선 = 0.22 · fg/muted 40 %**("Today's weather picks" 글자 색 · Refresh 원 테두리와 같은 두께): 1 border/default → 0.22 fg/muted 40 % — Air quality 머리 줄 아래 · Weather Card Picks head 위 · 6.1 프로필 카드(닉네임 위)
- **6.1 · 6.2 프로필 헤더 검색 버튼 없앰**: 날씨 제목 줄 오른쪽 흰색 glass `search` → 없음(내 프로필 · 다른 요리사 프로필). Home · Community · Timer는 그대로
- **Weather Card Refresh 원 테두리** border/default → **fg/muted**("Today's weather picks" 글자와 같은 색). 6.3 새로고침은 그대로. 코드 `RefreshButton` `ring`
- **5.1 타이머 첫 화면 큰 링 트랙 = 흰색 glass 도넛**: bg/emphasis → 블러 30 + 흰색 45 % + 바깥 · 안쪽 1 테두리(glass/stroke-strong · glass/stroke). 타이머가 있을 때는 그대로 bg/emphasis. 코드 `TimerRing` `glass`
- **5.1 Running 카드 · 빈 자리 카드 = 흰색 glass**: bg/default + border/default → 흰색 glass(static/white 60 %) + 테두리 glass/stroke-strong(끝난 카드 테두리는 fg/default 그대로)
- **원 · 알약 모양 glass가 네모로 보이던 것 수정**(iOS 26+ 시스템 글래스): 부모의 radius · 자르기가 시스템 글래스 모양에 적용되지 않아 빛 · 가장자리가 네모로 그려졌다 → `GlassSurface` `radius`로 모양을 직접 지정. CreateFAB · TabBar 캡슐 · 헤더 벨 · 설정 · 검색 · 프로필 도토리 칩 · Follow · Message · Weather Card(홈 · 프로필) · 끼니 슬롯 강조 · 대기질 카드 · 문구 상자. FAB 위쪽 빛 28 % → **18 %**(시스템 글래스 빛과 겹쳐 과하지 않게)
- **Now 끼니 슬롯 글로우 링**: 사진이 있는 Now 칸 썸네일 74 바깥에 Gradient/Dusk 링(선 2 + 글로우 5 · 40 %)이 6초에 한 바퀴 도는 빛으로 돈다(홈 탭 보일 때만, Reduce Motion = 멈춘 링, 빈 칸은 없음). Figma에는 아직 없음
- **CreateFAB 원 윤곽 또렷하게**: 검정 glass 85 % → **92 %**, 테두리 0.5 border/default(검정 위에서 안 보임) → **1 glass/stroke**(흰색 32 %), 위쪽 빛(흰색 28 % → 가운데 0) 추가. 그림자를 바깥 원으로 옮김(전: 잘라 내는 같은 뷰에 있어 iOS에서 그림자가 안 보였음)
- **5.1 타이머 끝난 상태 = 검정**: 초록(큰 링 · 00:00 fg/success, Running 카드 테두리 · 작은 링 · Done 배지 세이지 fg/done · bg/success-subtle) → **fg/default**(큰 링 · 00:00 · 작은 링 · 테두리 · Done 글자), Done 배지 bg/inverse + fg/inverse. **Reset all 글자** fg/secondary → **static/white**
- **TabBar 캡슐 · CreateFAB = glass**: 캡슐 블러 60 + glass/surface → `GlassSurface`(iOS 26+ 시스템 글래스, glass/surface 60 % 틴트 · 그 밖은 전과 같음). FAB 단색 bg/kick → **검정 glass static/ink 85 %**(Follow 버튼과 같음, 흰 `+` 그대로)
- **6.1 Profile 설정 버튼 = 흰색 glass 원**: IconButton Soft → 알림 벨과 같은 40 원 흰색 glass(static/white 60 %) + `settings` 20 static/ink
- **헤더 알림 벨 = 흰색 glass 원**: IconButton Soft(bg/subtle + Elevation/1) → 검색 버튼과 같은 40 원 흰색 glass(static/white 60 %) + `bell` 20 static/ink, 안 읽은 점 그대로(Home · Community · Timer). 코드 `IconButton` `glass`
- **5.1 Timer 탭 헤더 오른쪽에 알림 벨**: 빈 40 자리 → `bell`(Home · Community와 같음, 안 읽은 점 · 누르면 2.8). 게시물에서 연 타이머(뒤로 버튼 있는 화면)는 그대로 빈 자리
- **검색 버튼 = 모든 탭 같은 자리 · 흰색 glass 원**: 홈에만 있던 맨 `search` 24 → ScreenHeader 공통(Home · Community · Timer · Profile · 다른 요리사 프로필) 40 원 흰색 glass(static/white 60 %) + `search` 20 static/ink, 제목 글자 가운데에 맞춰 6 내림. 2.9 키보드는 화면 이동 애니메이션이 끝난 뒤 열림(전: 이동과 동시 → 끊김)
- **2.9 Search 새 화면 + 홈 검색 아이콘**: 홈 대제목 줄 오른쪽에 `search` 24 → 2.9(검색 바 pill 48 · 최근 검색 최대 10개(날짜 · 하나 지우기 · Clear all) · 입력 중 제안 · 모든 공개 게시물 결과 그리드 · 0개면 3.3 빈 상태). Figma 프레임은 아직 없음. 새 i18n 키 `search.*`(9개 언어)
- **댓글 · 답변 작성자 → 프로필**: 7.1 댓글 · 3.8 답변의 아바타 · 이름을 누르면 작성자 프로필(4.5, 내 것 → 6.1 탭)로 이동. 전에는 누를 수 없었음(`CommentRow` `onAuthor`)
- **노을 wash 핑크 줄임**: sunny_sunset 아래 색 `#FF8FA3` → **`#FFA98A`**(피치), 흐린 원 `#FF9E7A` → `#FFA472` · snow_sunset 위 색 `#F2D4DC` → **`#F2D8CE`**, 흐린 원 `#FBE3E6` → `#FBE6DC`. cloudy · rain 노을은 그대로
- **7.1 Post detail 노을 wash 짧게**: 노을 시간대에만 880 → **420**(페이드가 화면 아래까지 내려오지 않음). 낮 · 밤 · 다른 화면은 880 그대로
- **7.1 Post detail 상단 로고**([TopBar 1233:12385](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1233-12385)): 뒤로 버튼만 있던 줄(44) → **TopBar Type=timer**(52 · 뒤로 40 · 가운데 Logo Compact · 빈 40). 불러오는 중 · 없는 게시물 화면 · 8.3 미리보기도 같음
- **프로필 도토리 칩 · Follow · Message = 글래스**(내 프로필 · 다른 요리사): 도토리 칩 bg/muted → **흰색 glass**(static/white 60 %). Follow bg/kick → **검정 glass**(static/ink 85 %, 흰 글자), Following · Message bg/muted → **흰색 glass**(글자 static/ink — 다크 모드에서도 같은 모양). 코드 `GlassSurface`
- **Weather Card 상태 문구가 길면 왼쪽으로 흐름**: 한 줄에서 …로 잘리던 것(es · pt-BR 등) → `MarqueeText`(타이머 음식 이름과 같은 모션, 왼쪽 정렬 옵션 추가) — 홈 · 프로필 카드 · Nearby. 흐름 상자 위아래로 8 여유를 둬 Title/M 글자 윗부분 · 꼬리(g · y)가 잘리지 않게 함
- **날씨 상태 · 아이콘 · 헤더 · 배경 맞춤**: ① Weather Card 상태 문구가 3D 아이콘과 같은 말(802 "Clear" → **Partly cloudy**, 801 **Mostly sunny / Mostly clear**, 어는 비 **Freezing rain**, 비와 눈, 강풍 **Extreme wind** — 새 i18n 키 `home.condition.mostly-sunny · partly-cloudy · mostly-clear · freezing-rain · rain-snow · extreme-wind`). 803 cloudy 문구 "Partly cloudy / 구름 조금" → **Mostly cloudy / 구름 많음**(§2.4 운량 6–8), id · th · vi overcast는 "짙은 흐림"(Berawan tebal · ฟ้าครึ้ม · U ám)으로 구분. `weatherDetail.ice · hurricane`과 02-components Weather Tag 상태 이름 목록도 같은 말로 ② "until": 맑음 → 맑은 밤을 날씨 변화로 치지 않고 24시간 안만 ③ 밤: shower · heat 햇빛 번짐 제거, heat · dust 3D 아이콘은 밤하늘(운량 아이콘 · fog-night) ④ 헤더 morning · evening · 날짜 = 날씨 장소의 시계, 분마다 갱신 ⑤ 1.4 Location 오브 = 지금 날씨의 3D 아이콘(전: 늘 맑음 그림), 기온 °F 설정 반영 ⑥ cold 모션에서 내리는 눈 제거(서리 반짝임만) ⑦ 개발용 날씨 미리보기가 Weather Card에도 적용
- **weather header 둘째 단어(morning · afternoon · evening) 대비**: 유리 틴트의 최소 대비 1.4(틴트 100 % 기준) → **2.4(실제로 그린 75 % 기준)**. 밝은 wash에서 거의 안 보이던 글자(cloudy_sunset 1.08 · rain_sunset 1.21 등)가 자동으로 진한 잉크로 올라간다(예: sunny/cloudy/snow day → fg/muted, rain day · sunny sunset → fg/secondary, cloudy · rain sunset → fg/default). 밤 wash는 대부분 그대로
- **끼니 슬롯 강조(slot glass) 변경**([136:4513](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=136-4513)): 면 bg/muted 45 % → **bg/subtle 100 %**(라이트 흰색), 효과 스타일 Surface/Liquid glass slot 깊이 10 → **21**, 서리 4 → **13**, 퍼짐 0.07. 코드 `GlassSurface` tint bg/subtle · 불투명
- **대기질 문구 상자 = 글래스**([1281:20225](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1281-20225)): 면 bg/default → **static/white 10 % + Glass 효과**(빛 0.8 · 굴절 0.8 · 깊이 20 · 분산 0.5 · 서리 4). 코드 `GlassSurface`(iOS 26+ 시스템 글래스, 그 밖 블러 + 흰색 10 %)
- **3.7 Ask the neighborhood Post question 위치**: 아래 고정(키보드와 함께 올라와 질문 칸을 가림) → 질문 칸 바로 아래 본문 흐름 안(안내 박스 위)
- **4.1 Trending tags Food Card Row ⋯ 삭제**: 북마크 오른쪽에 보이던 ⋯ 제거(신고·차단은 7.1에서)
- **대기질 문구 `{menu}` = Weather card Now 요리**: 요리 방식(`cooking_methods`)이 저장된 게시물이 없어 늘 fallback 문장만 나오던 것 → Now 슬롯 요리 이름을 넣는다(등급과 요리 방식이 부딪히면 동네 인기 요리 목록 → fallback). Refresh로 Now가 바뀌면 문장도 다시 고름
- **홈 피드 ⋯ 연결**: 눌러도 아무 일 없던 Feed Post ⋯ → 7.3 신고 · 차단 시트(Community와 같음). 내 게시물에는 ⋯를 보이지 않는다. 차단하면 그 사람 게시물을 빼고 피드를 다시 불러온다

## v1.8.7 — 2026-11-28 (냉장고 메모)

- **프로필 상태 메시지 글자 Body/S 13 → Body/M 15**(1233:14195 · 자리표시 "Add a status message" 포함)
- **프로필 카드도 리퀴드 글래스**: 6.1–6.4 공통 헤더의 Weather Card(1233:14208, 인스턴스 3개 포함) 효과 스타일 Surface/Glass card → **Surface/Liquid glass card**, 코드 블러 + glass/surface → `GlassSurface`(홈 Weather Card와 같음)
- **대기질 값 글자 2단계**([PM10 1321:20916](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1321-20916)): 숫자 Body/M Strong(15) + 단위 Body/S Strong(13) 따로(전: "22 µg/m³" 한 덩어리 15). 문구 파일 `labels.unit` 추가. Figma Normal · Bad 예시 값 38 / 18 · 135 / 66, 게이지 점을 실제 계산 위치로
- **대기질 흐름 선 → 세로 게이지**([Air Quality Card 1284:1087](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1284-1087)): 흐름 선(18시간 + 예보 6시간) 삭제, PM10 왼쪽에 13 × 42 게이지. 위 = 깨끗함, 좋음 · 매우나쁨은 자기 트랙, 보통 · 나쁨은 한 트랙(위 · 아래 절반) 공유, 점 빛 = 등급 색, 0.6초 이동. 게이지 · PM 쌍 간격 16 → 5. 앱은 `air_forecast` · 긴 기록 창을 더는 부르지 않는다(어제 ±1시간만). Figma 변형 이름 ㅅ · State9 · State10 → Normal · Bad · Very bad
- **대기질 무지개 막대 → 흐름 선**([Air trend 1281:20341](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1281-20341)): 지난 18시간 → 지금 → 6시간 예보를 등급 눈금으로 이은 은은한 fg/muted 선 + 지금 위치의 등급 색 세로 마커 · 흰 점(숫자 없음). `Gradient/Air quality` 토큰 삭제. 데이터: Edge Function `weather` air_history 창 6 → 26시간, kind **air_forecast** 추가(**재배포 필요** — 전에는 평평한 선)
- **리퀴드 글래스**: Weather Card · Air Quality Card 면 = 새 효과 스타일 Surface/Liquid glass card(Figma Glass 효과), 끼니 슬롯 강조(136:4513) = bg/muted 45 % + Surface/Liquid glass slot. 코드 `GlassSurface`(iOS 26+ 시스템 Liquid Glass, 그 밖 블러)
- **다람쥐 얼굴 배경 투명**: `assets/air/*.png`가 흰 배경으로 내보내져 흰 상자가 보이던 것 → 배경 제거(가장자리 부드럽게)
- **Mood wash 880을 모든 화면에**: 네 탭 · 푸시 화면 자체 wash 모두 880(위 420 그대로, 페이드만 길게 — 전: Home만)
- **대기질 문구 한국어 파일 삭제**(영어 우선 출시): `src/copy/airquality-copy.ko.json` 삭제 → 모든 앱 언어에서 `airquality-copy.en.json`. 한국어 전용 `{menu}` 조사 검사 · en/ko 짝 검사 테스트 삭제(21개 유지)
- **대기질 카드 = 텍스트 집밥 추천 다시**: 문구 상자 = 등급 × 시간대(아침 · 점심 · 저녁 · 밤) 템플릿 3개 중 1개 + `{menu}` = 등급에 맞는 요리 방식(8.2 Cooking method)의 동네 인기 요리, 직전 템플릿 · 메뉴 제외, 없으면 fallback(전: 등급 상태 + 어제 비교). **버튼 · 이동 없음**. 영어 문구 파일에 같은 id의 템플릿 48개 번역 추가. `useAirLine` · 요리 풀 `methods` 복구, 테스트 28개
- **Home Mood wash를 Air quality card까지**: Home wash 높이 420 → **880**(위 420은 그대로, 55 % 지점 색 → 바탕색 페이드만 길게 — `MoodGradient extend`). Air Quality Card 면을 Weather Card와 같게(Figma: glass/surface 88 % + **Surface/Glass card** 스타일 연결 — 전: 임의 효과) — 뒤 날씨 색이 비친다. Figma 2.1c 예시 wash 880 · 카드 인스턴스 최신으로 교체
- **Weather Tag Size = XXL 추가**([362:332](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=362-332)): 높이 33, padding 6 14 6 11, gap 6, 아이콘 20, Body/M Strong(L 24 · XL 28에서 한 단계 위). 코드 `WeatherTag size="XXL"`(Acorn Tag는 L · XL 그대로)
- **대기질 막대 양끝 잘림 수정 · 문구 상자**: 선 · 빛을 양끝에서 6 안쪽으로, 빛 블러가 막대 밖까지 퍼지도록(Skia 캔버스 16 여유) — 전: 끝에서 빛이 각지게 잘림. 문구 상자 Body/S → **Body/M**, padding 아래 6 → **8**(Figma 7.2 → space/8), 글자는 상자 폭을 채움(Figma에서 고정 폭 296이 상자 안쪽 284보다 넓어 넘치던 것 수정). 네 등급 예시 문구 복구
- **Figma Weather Mood · Time 추가**([1299:1006](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1299-1006), Components › 10 Weather mood): Family × Time 12개 variant(기존 Weather Mood 카드 모양) + 페인트 스타일 `Mood/sunny_day` … `Mood/snow_night` 12개(코드 `BACKDROPS`와 같은 값)
- **Weather Mood 배경 = 계열 × 낮 · 노을 · 밤**([01-foundations §2.4b](01-foundations.md)): 맑음 · 흐림 · 비 · 눈 × 3 = 12개 배경(`sunny_day` … `snow_night`, 색은 표 그대로). 시간대 = 일출 · 일몰 앞뒤 1시간 노을 · 그 사이 낮 · 그 외 밤(OpenWeather 일출 · 일몰, 없으면 06:00 / 18:00 — 전: 21–5시만 밤, 배경 색은 낮밤 같음). 바뀔 때 1초 페이드. 헤더 날짜 · 제목 글자를 배경 대비로(밤 = 흰색 — 전: fg/default 고정), 제목 둘째 단어 유리 틴트도 대비에 맞춰 한 단계 진하게. 개발 미리보기에 12칸 + Day · Sunset · Night
- **별 RGB 글로 절반 · 더 은은하게**: 맑은 밤 별 중 **2개에 1개만** 빨강 · 초록 · 파랑 후광(전: 모든 별), 후광 크기 별의 5배 → **4배**, 밝기 0.35 → **0.2**
- **대기질 카드 오래된 값 경고 삭제**: 3시간 넘은 값의 "From {hours} hours ago…" 줄 · 문구 `states.stale`(en · ko) · `staleHours` 삭제. 기준 시각("As of …")만 남김
- **대기질 카드 = Figma 1284:1087 최종안**: 등급별 다람쥐 얼굴 48 + Title/L 등급(전: Title/XL 37 — 코드 토큰 삭제) · PM 쌍 간격 16 · 막대를 문구 위로(선 7 · 빛 13 · 손잡이 12, 다람쥐는 막대에서 뺌) · 문구는 bg/default 상자(radius sm · padding 6 12 — Figma 6 · 11도 토큰으로 맞춤) · 카드 padding 16 20 20 · gap 10. Stale variant 삭제(경고 줄은 문구 상자 안). 영어 등급 "Very Unhealthy". 그림 `assets/air/*.png`
- **대기질 카드 새 디자인 · 요리 추천 삭제**([1284:1087](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1284-1087)): 머리 줄 "Air quality" ··· "As of 6:00 PM" → 구분선 → 등급 **Title/XL**(새 스타일 Outfit Medium 37/39) + PM10 · PM2.5(안 들어가면 다음 줄 오른쪽) → 문구 = 등급 상태 + 어제 비교 → **네온 그라데이션 막대**(선 3 + 흐린 빛, `Gradient/Air quality`, 흰 손잡이 + 그 자리 색 후광, 다람쥐). 메뉴 · 템플릿 · 버튼(레시피 · 장보기 · 이웃 · 있는 재료 · 끓이는 요리) · 4칸 등급 막대 삭제, `useAirLine` 삭제, 6.3 `focus=pantry` · 4.2 `method:` 페이지 삭제(쓰는 곳 없음). 8.2 Cooking method 칩은 저장만 남김
- **대기질 문구 영어 추가**: `src/copy/airquality-copy.en.json`(Good · Moderate · Unhealthy · Very unhealthy …) — 앱 언어가 en이 아니고 ko도 아니면 en. 글꼴 = 옹달샘 글꼴(Outfit)
- **대기질 출처 = 1.2 Sign in**: 대기질 카드 아래 "출처 OpenWeather · …"를 빼고(카드 = "오후 3:00 기준"만), 1.2 Sign in 약관 문구 아래 Caption fg/muted "Weather & air quality data: OpenWeather"(`signIn.dataSource` 9개 언어). 문구 파일에서 `labels.source` · `sources` 삭제. Figma 1.2 Sign in Block · Button에 같은 줄 추가
- **Home 대기질 기반 집밥 추천 카드 추가**(코드 기준, Figma 프레임 없음 — [02-home 4b](04-screens/02-home.md) · 규칙 [§6.11](05-behavior.md)): Weather card 아래 12에 유리 카드 — 등급(좋음 · 보통 · 나쁨 · 매우나쁨, 환경부 기준 · PM10/PM2.5 중 나쁜 쪽) · 4칸 등급 막대 · 미세먼지 · 초미세먼지 농도 · 어제 비교 · 등급 × 시간대 문구(동네 인기 요리를 `{menu}`로, 직전 템플릿 · 메뉴 제외, 없으면 fallback) · 버튼(레시피 · 장보기 · 이웃 집밥 · 있는 재료 · 끓이는 요리) · 출처 · 기준 시각. AQI 숫자는 안 보임. 위치 없음 · 못 읽음 · 3시간 지난 값 = states 문구. 문구는 `src/copy/airquality-copy.ko.json`(한국어만, 모든 앱 언어에서 한국어) — 원본에 `labels` · `sources` · `methods` 묶음을 더함
- **8.2 Cooking method 칩 줄**(선택 · 여러 개 · Home-cooked만, Landscape 아래): Grill · Stir-fry · Pan-fry · Simmer · Steam · Boil · Quick & easy — DB `foods.cooking_methods`(20261203000000), 문구 `share.cookingMethod` · `cookingMethod.*` 9개 언어
- **4.2 태그 페이지 = 요리 방식 모음도**: `/tag/method:<key>`(예: `method:simmer`)
- **6.3 Diary `focus=pantry`**: 대기질 카드 "있는 재료로 찾기" → Diary를 열고 냉장고 · What you can cook now까지 내림
- **대기질 데이터**: Edge Function `weather`에 kind `air` · `air_history`(OpenWeather Air Pollution, 같은 키 · 캐시 30분 / 6시간, 로그인 · 좌표만)
- **토큰** `air/good` · `air/normal` · `air/bad` · `air/very-bad`(라이트 · 다크, 보라 없음) · **Button `wrap`**(긴 글자는 줄바꿈하며 높이가 늘어남) · **Text `lang`**(앱과 다른 언어 문구의 글꼴)
- **테스트** `npm test`: 등급 경계값 · `{menu}` 뒤 조사 · fallback · 연속 중복 없음
- **맑은 밤하늘 = 별똥별 + 별 RGB 글로**: clear-night · 밤의 clear Weather Mood 모션에 별똥별 추가(동시에 최대 2개, 32° 기울어 오른쪽 위 → 왼쪽 아래, 0.7–1.1초 비행 · 6–14초 쉼, 매번 새 위치, 밀도 ×3 적용 안 함, Reduce Motion에서는 없음). 별마다 뒤에 빨강 · 초록 · 파랑을 차례로 쓰는 흐린 글로(별의 5배, 최대 0.35, 반짝임과 같이 밝아지고 커짐). 색은 `FX_COLOR.starGlow`. cold 서리 반짝임은 그대로
- **7.1 More from 타일 도토리 탭 = 토글**: Dish Tile 02의 Acorn Tag가 눌리지 않고 타일 전체(게시물 이동)로 넘어가던 것 → 6.1 · 4.5처럼 주고/취소(채운 도토리 · 숫자 즉시 반영, 실패하면 되돌림). 오프라인 사본에서는 탭 안 됨
- **Weather Mood 입자 3배 · Weather Card까지**: 모든 무드의 비 · 눈 · 진눈깨비 · 빛 입자 · 별 · 바람 줄 개수와 상한 ×3이 기본(`FX_DENSITY` 3 — 전: 1.2 Sign in만 3배, 이제 네 탭 · 7.1도 같음). 네 탭 모션 레이어를 wash(420)와 떼어 **높이 640**(스크롤 이동 · 페이드는 wash와 같이) → 입자가 위쪽에만 몰리지 않고 Weather Card(y 212–520)까지 보이고 384 → 640에서 사라짐. 구름 · 별 · 빛 번짐 위치도 새 높이 비율로 조금 아래로 퍼짐
- **6.3 "What you can cook now" 새로고침 = Weather Card Refresh 버튼**: `rotate-ccw` 20 fg/secondary 아이콘만 → 32 원 · 1px border/default · 아이콘 16 · **흰 배경 bg/subtle** · 탭마다 회전 400ms · 1초 연타 무시. 두 곳이 공통 `RefreshButton` 사용
- **7.1 Steps 단계 사이 14 → 8**([601:12668](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=601-12668)): `Recipe Step` 목록 gap 8. 제목 Steps → 목록 14는 그대로. 8.3 미리보기도 같이(공통 `DishRecipe`)
- **댓글 · 답 더보기 메뉴**: Comment 이름 줄 오른쪽에 `more-horizontal` 18 fg/muted(Figma 컴포넌트에는 없음, 앱 추가) → 내 댓글 = **Edit** · Delete, 남의 댓글 = **Report**(내 게시물이면 + Delete). 길게 누르기도 같은 메뉴. Edit = 본문을 입력칸에 넣고 위에 "Editing comment / Editing answer" + `x` 취소, 전송 = 저장. 7.1 댓글 · 3.8 답 같이(공통 `CommentRow`). 3.8 답은 이제 수정도 됨. 문구 `dish.editingComment` · `ask.editingAnswer` 9개 언어 추가. DB `20261202000000_edit_own_comments_answers.sql`(본인 행 update RLS — 없어서 수정이 0행이었음)
- **댓글 본문 Body/M → Body/Comment**(Comment [132:4846](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=132-4846)): 새 글자 스타일 **Body/Comment** = Outfit Regular 14.8/18, +0.13(Figma 값 그대로). 색은 Figma `#242424`가 토큰에 없어 fg/default(#1B1C22). 7.1 댓글 · 3.8 질문 답 같이. 아바타 40 · 이름 Body/M Strong · 시간 Caption fg/disabled · 간격 10/6/2는 그대로
- **6.3 칸 선택 "Shopping list" 글자 정가운데**: 2줄 행간 16이 Outfit 높이(19)보다 작아 글자가 약 1.5pt 위로 떠 보이던 것 → `Text`에 `leading` 옵션 추가(행간을 줄이면서 잘린 만큼 아래로 내림)
- **6.3 "What you can cook now" 박스 오른쪽 padding 14 → 0**(위 · 아래 · 왼쪽은 그대로). 제목 줄(새로고침 버튼) · 안내 글은 오른쪽 14를 그대로 둠
- **6.3 "What you can cook now" 새로고침**: 제목 줄 오른쪽에 `rotate-ccw` 버튼 → 다음 순위 5개, 끝까지 보면 최신 게시물 다시 불러와 처음부터(전: 상위 5개 고정). 문구 `fridge.refreshCook` 9개 언어 추가
- **6.3 Shopping list 칩 탭 = 삭제**: 탭 체크/해제 · 길게 눌러 삭제 → Fridge / Freezer와 같이 **탭 → "Remove {name}?" 확인 후 삭제**. 체크가 없어져 "Bought → to the fridge" 버튼 삭제(옮기기는 끌어서 놓기). 문구 `fridge.moveToFridge` 9개 언어 삭제, `toggleShopping` · `moveCheckedToFridge` 삭제

## v1.8.6 — 2026-11-27 (프로필 · 다이어리 · 냉장고 · 지역 이름 언어)

- **타이머 "— done" 토스트 위치**: TabBar 캡슐 위 42 → **8**(토스트 아래 끝 = 하단 safe area + 96 → 바 윗면 + 8)
- **푸시 화면 탭 다시 누르기 = 맨 위로**: TabBar가 있는 푸시 화면(4.2 · 4.3 · 4.4 Tables · 4.5 · Questions · Viral · 다른 사람 프로필)에서 켜져 있는 Community 탭을 누르면, 아래로 스크롤한 상태면 먼저 그 화면 맨 위로(전: 바로 Community 탭으로 돌아감). 맨 위에서 누르면 전처럼 탭으로. 네 탭 화면은 전과 같이 다시 누르면 맨 위로
- **Community Challenges 탭 삭제**(나중에 다시 넣음): 밑줄 탭 Explore · Following · Challenges → **Explore · Following**. 4.9 Food challenges · 4.10 · 4.10b · 4.10c 화면, 공유 흐름의 챌린지 참가(사진 1장 · "Joining: …"), 챌린지 테마 그림 `assets/holidays/{chuseok,halloween,christmas,seollal,valentine,forest}.jpg`, 서비스 함수 삭제. 탭 맨 아래 **Viral Bites**도 함께 빠짐(4.7 Viral 상세 코드는 남았지만 여는 곳 없음). 문구 `challenge.*` · `community.challenges` · `community.challengesTab` · `share.inChallenge` · `share.challengeOnePhoto` · `share.pickHintChallenge` 9개 언어 삭제. DB 테이블 challenges · challenge_participants · challenge_entries는 그대로. 문서의 챌린지 명세(Challenges 탭 · 4.9 · 4.10 · 4.10b · 4.10c · 2.1c)는 [99-removed-in-v1](04-screens/99-removed-in-v1.md)로 옮김
- **4.4 "Neighbors' Table" 제목**([813:12215](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=813-12215)): Title/L → **Display/M**(Fraunces SemiBold 24/29 — Today’s Pick과 같은 스타일)
- **1.2 Sign in = 지금 내 위치 날씨**([1207:10884](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1207-10884)): 해 + 도토리 3D와 제목 · 본문 → 가운데 정렬 **weather header**(Logo · "TUE, OCT 27, 2026" / "MAPO, SEOUL" 두 줄 · Weather card · small — 기온 Numeric/XL · 상태 · H/L · until) (로고 아래 118, 블록 y 212) + **지금 날씨 Weather 3D** 156(y 346) + 아래 **풍경 이미지**(1.1과 같은 splash-landscape, 43.2 % 위치로 잘림). **하늘(Mood wash) · Weather Mood 모션(입자 3배 — WeatherMoodLayer `density` 옵션 추가) · 3D 아이콘이 지금 날씨를 따름**(맑음 = 1.1 하늘, 그 밖 = 그 무드, LaunchBackdrop `weather` 옵션). 화면이 열리면 위치 권한을 묻고 기기 위치 날씨를 보여 줌(거부 → 날짜만, 맑음 + 카드 자리에 **"Turn on location"** 버튼 Outline M `navigation` → iOS 설정, 돌아오면 다시 읽음 — Figma **1.2b State · Location off** [1271:10687](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1271-10687) 추가). 버튼 블록 y 544–668(Home Indicator 위 142), 순서 Apple → Google → 약관 Caption(전: Caption이 버튼 위, Google 754–800). StatusBar Dark. 안 쓰는 `signIn.title · body` 9개 언어 삭제, `assets/launch/sun-3d · acorn-3d · sun-shadow` 삭제
- **Recipe Step 번호 · 본문 정렬**(132:4806): 본문(Body/M 줄 높이 20)이 번호 원(28)보다 4pt 위에 떠 보이던 것 → 본문 위 패딩 **4**(첫 줄 가운데 = 번호 가운데). Figma 두 variant(Timer=No · Yes)와 앱(7.1 · 8.3) 같이
- **장보기 이름 통일 = "Shopping list"**: 상세 버튼 "Add to shopping" → **"Add to shopping list"**, 다이어리 칸 · 빈 화면 · 토스트의 "Shopping memo" → **"Shopping list"**(en `dish.addToShopping` · `fridge.shoppingZone` · `shoppingZoneTwoLine` · `shoppingEmpty` · `shopping.added`). 다른 언어는 원래 쓰던 이름에 버튼만 맞춤: ko "장보기 메모에 담기" · id "Tambah ke catatan belanja" · vi "Thêm vào ghi chú đi chợ"(나머지 6개 언어는 이미 일치). Figma 6곳(Screens 956:12336 · 956:12345, App Store 1035:9764 · 9786 · 10479 · 10501)도 "Shopping list"로. 개인정보처리방침(en) "fridge and shopping memos" → "fridge memo and shopping list"(ko "장보기 메모"는 앱 문구와 같아 그대로)
- **Challenges 탭 간격**([826:15539](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=826-15539)): This week’s challenge 제목 위 20 → **22**, 제목 → 카드 12 → **15**. Coming up 제목 묶음에 위 **22** · 아래 **3** 추가(제목 위 32 → 54, 제목 → 카드 12 → 15). 나머지 섹션은 그대로. 진행 중 챌린지가 없을 때(**4.10 No Challenge** [1269:18199](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1269-18199)) Coming up은 섹션 위 32 없이 탭 바로 아래에서 시작
- **1.1 Splash 풍경 이미지 아래로**([1157:10518](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1157-10518)): 이미지 위치 32.46 % → **32.8 %**(약 2pt 아래). 아래 글로는 1.1 = y 228, 1.2 = y 236으로 화면별로 나눔. 00-launch 1.1 레이아웃 설명을 실제 화면(풍경 · 하늘 · 글로 · Wordmark)으로 고침
- **1.1 · 1.2 흰 글로 그리기 방식**: SVG 가우시안 블러(σ 51.65)가 iOS에서 가로로 뚝 잘려 1.2 해 아래에 선이 보이던 문제 → 두 띠의 세로 블러 모양(정규분포)을 계산한 세로 그라데이션 2개(띠마다 13단계)로 그림. 아래 띠 y 228–617 → **236–625**(Figma). 1.2 풍경 위 끝 120 페이드 추가. 개발용 "Dev · test account" 버튼을 로고 옆 → 왼쪽 아래로
- **`weather` 함수 로그인 전 허용**: 좌표로 읽는 current · forecast만, IP당 시간 30회(cache miss 기준). geo · 도시 이름 조회는 여전히 로그인 필요 → **`supabase functions deploy weather` 필요**
- **1.1b Welcome = 편지 화면**([197:6526](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=197-6526)): 기능 카드 2×2 앱 소개 → Figma대로 선셋 띠 + 편지 시트(다람쥐 3D · 제목 · 편지 3문단 · 서명 · Continue · 안내). 새 텍스트 토큰 `Body/Letter`(15/22). 문구 `welcome.cta` "Share my first meal" → **"Continue"**(9개 언어), en 제목 · 편지 문구 Figma대로, 안 쓰는 `welcome.introTitle · introBody · features.* · start` 삭제
- **v1은 영어로만 출시**: 앱 언어 = English 고정(기기 언어 · 예전 선택과 관계없이). 9.6에서 나머지 8개 언어는 "Coming soon"으로 선택 불가. 번역 파일은 유지(`LAUNCHED_LANGUAGES`에 추가하면 열림). 문구 `settings.languageSoon` 9개 언어 추가
- **로그인하면 날씨를 바로 읽기**(2.6 "No weather yet"이 남던 문제): 로그인 전 읽기는 건너뛰고(401), 처음 로그인 · 다시 로그인 시 즉시 다시 읽음. 실패한 읽기는 10분 캐시에 남기지 않음(`src/lib/useHere.ts`)
- **6.3 Weekly Menu 헤더**: Month view `calendar-days` 아이콘을 오른쪽 화살표 옆 → **제목 바로 오른쪽**(gap 8)으로(11/13 요청 반영). 화살표는 오른쪽 끝 그대로. Figma 6.3(747:11057)은 아직 "Month view" 글자
- **Fridge 칸 선택 Shopping memo 2줄**(956:12335): "Shopping / memo" Button/M 15, 행간 **16**(이 칸만), 가운데 정렬. 9개 언어 `fridge.shoppingZoneTwoLine` 추가
- **홈 Weather card · Meal Slot 간격**([136:4716](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=136-4716) · [131:4280](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=131-4280)): 카드 아래 padding 17 → **14**. 칸 안 라벨 → 썸네일 6 → **7**, 썸네일 → Weather Tag 0 → **3**(칸 높이 145 → 149, 카드 307 → 308)
- **Feed Post · 홈 피드 padding**([119:601](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=119-601) · [123:3261](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=123-3261)): Feed Post 아래 padding 24 → **18**. Block · feed 위 padding 40 → **24**, 게시물 사이 gap 24 → **0**(게시물 간 간격 48 → 18)
- **Display/M = 24 확정**: Today’s Pick 제목도 24(Figma 1238:16790의 26 덮어쓰기 제거 — 스타일 Display/M 24/29 그대로). 앱 코드는 이미 24
- **4.1 Community · Explore 오토레이아웃 점검**([1238:16768](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1238-16768)): 탭 블록 위 12 → **14**, 본문 위 28 → **21**(아래 28 그대로), 바닥 여백 110 + 24 → **110**(Table · Challenges도 같음), Popular today 카드 오른쪽 padding 16 → **24**. 제목 "Story of the day" → **"Today’s Pick"**(9개 언어 `community.story`)
- **4.4 "Neighbors' Table" 제목**([813:12215](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=813-12215)): Display/M → **Title/L**(Outfit Medium 22/27)
- **Meal Slot**([131:4278](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=131-4278)): 높이 hug. 간격 6 하나 → [라벨 → **6** → 썸네일] → **0** → Weather Tag. Weather Tag 높이 24 고정 → **hug 32**(5 + 22 + 5). 칸 좌우 padding 4 → **0**
- **프로필 Weather Card**([1233:14208](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1233-14208)): 버튼 불린 `showFollow` · `showMessage` 두 개 → **`showButton` 하나**(Follow · Message 함께). 카드 = 홈 Weather card와 같은 유리(배경 블러 + Elevation/3 그림자 추가), 아래 padding 18 → **17**. Now 줄 위 3 · 아래 4, 기온 padding 0 8 2 8 → **0 6 2 2**, 기온 → 상태 사이 4 → **0**
- **홈 · 커뮤니티 · 프로필 · 타이머 헤더와 Weather card 같은 자리**(2.1 · 4.1 · 6.1 · 5.1): 제목 → Weather card 홈 18 · 프로필 22 → **둘 다 20**(카드 y 212). weather header는 네 탭 모두 y 54 그대로. 6.1 탭 구분선 → 그리드 8 → **10**
- **weather header 컴포넌트**([1238:15501](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1238-15501)): 네 탭 공통 헤더를 Figma 컴포넌트로 분리 — 코드 `ScreenHeader`와 값이 같아 화면 변경 없음, 문서 · 코드 기준 노드만 연결
- **4.4 오늘의 식탁 "Place your dish" 빈 접시 삭제**: 내 게시물이 없으면 내 자리 없이 이웃 접시만(My seat는 그대로). 점선 접시 이미지 · 문구 `following.placeMine` 9개 언어 삭제
- **@ 전부 삭제**: 프로필 카드 · 설정 내 계정 · 차단 목록 · 9.2 아이디 안내(`settings.usernameHelper` 9개 언어)에서도 @ 삭제. Figma 프로필 카드 텍스트도 @ 없이
- **화면에 없는 버튼 · 칩 기능 정리**: Me too · Helpful · Asker’s pick 저장 함수와 그것만 쓰던 불러오기(question_me_too · answer_helpful · best_answer_id) 삭제(DB 테이블 · 컬럼은 그대로). 안 쓰는 문구 `ask.answersOverline · askersPick · helpful · kind · meToo · pick · unpick` 9개 언어 삭제
- **3.8 Question 답 = 댓글 모양**([469:11388](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=469-11388) · 3.8b [1242:10038](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1242-10038)): 답 = Comment(아바타 40 · 이름 Body/M Strong · 시간 Caption fg/disabled → 본문), "N ANSWERS" 제목 · 동네 · Asker’s pick 배지 · 고르기 메뉴 · Helpful 삭제(DB 컬럼은 남김). 질문 카드 아래 줄 `message-circle` 16 + "N answers" → **`message-circle` 24 + 숫자 Body/S Strong**(1242:10044, 커뮤니티 질문 카드도 같음). 답 없음 문구 가운데 정렬
- **댓글 이름 @ 삭제**: 게시물 댓글 · 질문 답변의 아이디 앞 @ 삭제(프로필 카드 · 설정 · 차단 목록은 그대로)
- **헤더 글자색 고정 + 제목 둘째 단어 유리 효과**(Figma 1238:15195 · 블러는 코드에서 추가): 날짜 · 제목을 wash 잉크 대신 **fg/default 고정**, 둘째 단어(evening)는 글자 안에서 뒤 배경을 흐리게 비추는 **반투명 유리**(BlurView 24 + fg/disabled 75 %). `@react-native-masked-view/masked-view` 0.3.2 추가 → **새 Dev Build 필요**
- **네 탭 공통 헤더 위치 통일**([1238:15195](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1238-15195)): 로고 줄 → 오버라인 → 제목 간격을 홈 · 프로필 · 커뮤니티 · 타이머 모두 **22 / 13**으로(전: 홈 20 / 11 · 프로필 22 / 22 · 커뮤니티 · 타이머 20 / 12). 홈 · 프로필 오버라인의 2 안쪽 들여쓰기 삭제. 제목 아래 간격(홈 18 · 프로필 22 · 나머지 12)은 그대로
- **3.8 Question Figma를 앱에 맞춤**([469:11388](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=469-11388)): 질문 카드를 상세용으로 분리(아바타 32 · `map-pin` 위치 · gap 12 · 사진 radius 12 · "N answers" 줄, 공유 · 북마크 삭제 — Explore Question Card 컴포넌트는 그대로), 답 이름 = @아이디. **3.8b State · No answers yet**(1242:10038) 추가
- **Question Card 아래 줄**([469:10124](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=469-10124)): 답변 수 · 공유 · 북마크 줄 좌우 21 → **0**(Explore · Our area 질문 카드)
- **Weather Card 끼니 칸 기온 잘림 수정**: Weather Tag(높이 24)가 넘치는 부분을 잘라 Body/L 기온(특히 한국어 글꼴)의 아래가 잘리던 문제 → 자르지 않음(크기 · 위치 그대로)
- **4.5 다른 요리사 카드 Follow · Message 불린**([1233:14208](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1233-14208)): `ProfileScreen`에 `showFollow` · `showMessage` 추가. 켜면 아이디 줄 87 → 12 → 상태 메시지 → 14 → 버튼(radius 8 → **9.6**, 사이 6 → **6.6**), 둘 다 끄면 126:4345 카드. 7.1 게시물 → 작성자 프로필은 버튼 숨김(`?actions=0`)
- **Weather Card**([136:4716](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=136-4716)): gap 12 → **14**, Now 줄 padding **3 0 4** 추가, 기온 padding 0 8 2 8 → **0 6 2 2**, 기온 → 상태 4 → **0**, Now main → 3D 아이콘 14 → **2**, Picks head 높이 **32**
- **글자 잘림 수정**: 줄 높이가 글꼴 높이보다 작은 모든 글자 스타일(Title/M · Overline · Display/XL · Display/L 등)에 큰 숫자와 같은 잘림 방지 적용(전에는 큰 숫자와 한 · 일 · 중 · 태 · 베트남어만). 자리 높이는 그대로
- **4.4 Neighbors' Table 내 자리 다시 추가**([730:11217](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=730-11217)): 테이블 맨 앞에 내 게시물 = **"My seat"**(Caption Strong fg/accent), 오늘 올린 게 없으면 **"Place your dish"** 점선 빈 접시(→ 8.1). 문구 `following.placeMine · mySeat` 9개 언어 다시 추가. 테이블 헤더: 제목 아래 Caption → **양 끝 정렬 + 날짜 알약**(0.6 fg/disabled 테두리, padding 3 8), 헤더 padding 3 6. 제목 → 첫 테이블 6 → **15**
- **6.x 프로필 헤더**(Profile Header [126:4345](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=126-4345)): 로고 줄 → 오버라인 → 제목 → 카드 간격 20 / 11 / 18 → **22 / 22 / 22**(ScreenHeader `profile`, 홈 · 커뮤니티는 그대로). 카드 gap 12 → **14**, 아바타 74 → **88**(테두리 border/default → 흰색 bg/subtle), 아이디 줄 높이 80 고정 삭제(이름 칸 105), 상태 메시지 Body/M → **Body/S**. 탭 구분선 화면 끝까지 → **좌우 20 안쪽**, 카드 → 탭 22 → **22 + 9**
- **Display/M 글자 스타일**: 26/29 → **24/29**(−0.45 그대로, Figma 텍스트 스타일, 앱 전체 적용)
- **5.1 큰 링 시간 위치**(mid 20:799 · 1219:18081): 시간 칸 폭 152 → **178**, 자동 글자 축소(adjustsFontSizeToFit) 삭제. 줄어든 글자가 58 줄 안에서 아래로 붙어 링 가운데보다 낮게 보이던 문제. 1시간 이상은 칸을 넓혀 가운데 기준 0.7배
- **7.1 Post detail 작성자 줄 · 사진 · 액션**(1219:18732 · 601:12935, 홈 Feed Post와 같은 규격): Avatar 48 → **40**, 줄 padding 12 16/14 → **12 21**, gap 12 → 10, 위치·시간 Body/S → **Caption**, 더보기 fg/secondary → **fg/default**. 사진 370×417(좌우 10) → **350×402(좌우 20)**, Weather Tag 20 · 16 → **18 · 18**, Photo Counter 오른쪽 아래 → **왼쪽 아래(18 · 16)**. Actions 좌우 20 → **38**. Actions → 제목 8 → **24**. 구분선 → Ingredients 28 → **20**, Ingredients → Steps 32 → **30**
- **6.x 프로필 탭**(Block · Tabs 1233:12327): 순서 Dishes → Saved → Diary를 **Dishes → Diary → Saved**로 바꿈. 탭 글자 Body/M Strong · Body/M → **Title/M**(선택 · 미선택 같음), 탭 사이 28 → **16**, 카드 → 탭 15 → **22**, 구분선 → 그리드 15 + 8 → **9 + 8**
- **4.5 다른 요리사 프로필 · 상단 더보기**: `more-horizontal` 버튼을 아이콘만 남김(흰 원 채움 · 테두리 · 그림자 삭제, 탭 영역 40 유지). IconButton에 `bare` 옵션 추가(다른 화면은 그대로)
- **9.3b Figma 추가**([1235:9394](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1235-9394), 9.9 복제 기반) · 9.3 Danger zone에 Deactivate account 행(`pause`) 추가. 세 번째 행 문구 → "Comments & messages are hidden"(한 줄에 맞춤, `settings.deaSocial` 9개 언어 수정)
- **9.3b Deactivate account 화면 추가**(Figma 없음, 9.9 레이아웃): 9.3 행 → 9.3b(Head · While deactivated 3행 · Deleted on 날짜 · Destructive L · Ghost L) → 확인 팝업. 비활성화 동안 프로필 · 요리 · 사진 · 댓글 · 질문 · 답변 · 메시지 · 팔로우 · 도토리 · 테이블/챌린지 참여를 다른 사람에게 숨김(migration `20261201010000_hide_deactivated_accounts.sql`, 매일 추천 푸시에서도 제외). 다시 로그인하면 "Welcome back" 팝업. 문구 `settings.deactivateTitle · deactivateBody · whileDeactivated · deaProfile · deaDishes · deaSocial · deactivateCaption · deaDeletedOn · reactivatedTitle · reactivatedBody` 9개 언어 추가
- **9.3 Deactivate account 추가**(Figma 없음): Danger zone의 Delete account 아래 `pause` 행 → 확인 팝업(30일 뒤 자동 삭제 안내) → 비활성화 · 로그아웃 → 1.1. 30일 안에 다시 로그인하면 복구, 아니면 매일 서버가 삭제. DB `profiles.deactivated_at` · `deactivate_own_account()` · `reactivate_own_account()` · cron `purge-deactivated-accounts`(migration `20261201000000_account_deactivation.sql`), Edge Function `purge-deactivated-accounts` 추가 · 삭제 로직을 `_shared/deleteUser.ts`로 묶음. 문구 `settings.deactivateAccount · deactivateConfirmTitle · deactivateConfirmBody · deactivateFailed` 9개 언어 추가
- **9.4 Pick time 최대 5개**(Figma 없음): 시간마다 Pick time 행, 탭 → 바꾸기 · **Remove this time**, 5개 미만이면 `plus` **Add pick time**. 시간 선택지 6 → 10개(12:00 · 15:00 · 18:00 · 20:00 추가). 푸시는 고른 시각마다 1번. `prefs.pickTime` → `pickTimes`(옛 값 자동 이전), DB `push_tokens.pick_times · last_sent_at` 추가(migration `20261130000000_daily_pick_times.sql`), send-daily-recommendation 수정. 문구 `settings.addPickTime · removePickTime` 9개 언어 추가
- **Diet & allergies 태그 직접 추가**(Figma 없음): DIET · ALLERGIES 칩 끝에 **Add your own** → 단어 입력(1–20자, 목록당 20개) → 선택된 칩으로 저장, 탭하면 삭제 확인. 그 단어가 든 요리는 추천 · 검색에서 빠지고, 직접 넣은 알레르기는 7.1 경고에도 표시. DB `profiles.custom_diet · custom_allergies` 추가(migration `20261129000000_profile_custom_diet_tags.sql`). 문구 `diet.add.*` 9개 언어 추가. 09-settings에 Diet & allergies 화면, 06-data-model에 `DietPrefs` 추가
- **고객 지원 메일 변경**: help@ongdalsaem.app → **app.ongdalsaem@gmail.com**(9.7 문의하기 링크 · 9.8 정보 캡션, `SUPPORT_EMAIL`)
- **7.1 Post detail 배경**: 내 현재 날씨의 Mood wash + 날씨 모션을 상세 화면에도 표시(스크롤 시 올라가며 사라짐, 뒤로 · 작성자 줄 글자색 = wash 잉크). `ScreenWash`에 `motion` 옵션 추가(다른 푸시 화면은 그대로 그라데이션만)
- **4.2 Tag 그리드 도토리 수정**: Dish Tile의 Acorn Tag가 눌리지 않던 문제 → 도토리 토글(내가 준 상태 기준). 같은 그리드(FoodGrid)를 쓰는 4.3 Country · 명절 · Viral · 4.4 Table · Nearby 그리드도 같이 적용
- **4.1 Community · Explore**(1113:25908) 다시 맞춤: 본문 위아래 32 → **28**, 탭 간격 24 → **16**. SectionHeader `›`(Neighbourhood questions · Trending tags) fg/muted → **fg/default**, Special days `›` 20 → **24** fg/default(SectionHeader에 `moreColor` · `moreSize` 추가, 다른 화면은 그대로). Popular today 카드: Caption fg/muted → fg/default, ⋯ → **`chevron-right` 20**(신고·차단은 7.1). Question Card: 테두리 삭제, radius 16 → **32**, "구 · 시간" fg/muted → fg/default
- **Food Card · Row**(12:384): 오버라인 → 제목 묶음 간격 3 → **4**, 제목 → 바이라인 0 → **3**, 북마크 20 fg/muted → **24 fg/default**, 오버라인 · 바이라인 fg/muted → fg/default(4.1 인스턴스)
- **4.1 Community 탭**(1113:25920): 탭 글자 Body/M Strong · Body/M → **Title/M**(Outfit Medium 18/18, −0.2, 선택 · 미선택 같음). UnderlineTabs에 `labelVariant` 추가(다른 화면 탭은 그대로)
- **7.1 Post detail**: "I made this" 버튼 삭제("I ate this"와 겹침, 문구 `dish.madeThis` 9개 언어 삭제). **More from**(601:13045): "See all" 글자 → `chevron-right` 20 아이콘(SectionHeader), Dish Tile → **Dish Tile 02**(131), 간격 16 → 8, 섹션 위아래 20 · 제목 → 줄 12
- **8.1a Edit photo 추가**(Figma 없음): 8.1에서 선택한 사진을 탭 → **Edit** → 자르기(Free · Original · 1:1 · 4:5 · 16:9) · 회전(90°) · 좌우 반전 · 밝기 · 노출 · 대비 · 채도 · 따뜻함. 원본은 두고 편집본으로 업로드, 다시 열면 원본에서 지난 설정 그대로. Skia(`@shopify/react-native-skia` 2.14.0) 추가 → **새 Dev Build 필요**. 문구 `share.editPhoto · editTitle · editDone · editCrop · editAdjust · editRotate · editFlip · editReset · aspectFree · aspectOriginal · editDiscardTitle · editLoadFailed · editSaveFailed · adjust.*` 9개 언어 추가. 9.8b 오픈소스 라이선스에 React Native Skia 추가
- **7.1 Post detail Meta**(601:12639): 캡션 Body/S → **Body/M**(fg/default), 제목 → 캡션 간격 16 → **13**
- **4.4 Neighbors' Table**(730:11217): 내 자리(Place your dish 빈 접시 · My seat) · 이웃 + Follow · 요리사 추천("Cooks to follow …") 삭제. 내 게시물은 그날 테이블에 이웃 게시물과 함께 **올린 순서대로**. 기간 3일 → **2주**, 요리사당 1개 · 하루 9개 제한 없앰, 처음 보이는 수 = 오늘 3줄 · 지난 날 2줄 → See more. 문구 `following.placeMine · mySeat · suggest · suggestBody` 9개 언어 삭제. 04-community 4.4 · 4.4b를 실제 화면대로 다시 씀
- **4.1 Story of the day**(1113:25926) = 오늘의 픽: 내 날씨와 같은 날씨 + 기온 ±1°C 게시물 중에서 고름(없으면 전처럼 날씨 조건 없이)
- **Weather Card**(136:4716): 기온 Numeric/XL 72 → **XXL 80**(Outfit Light 80/66, −2.6 — 새 글자 스타일, 6.1 프로필 기온도 같은 스타일로 바꿈). Meal Slot 기온 → **Weather Tag**(배경 없음, 높이 24, padding 5 12 5 9, gap 5): 아이콘 14 → **18**, 기온 Body/S Strong → **Body/L**. padding 18 20 17 · gap 12 · 칸 padding 8 4 10 4 · gap 6은 그대로
- **Body/L 글자 스타일**: 17/25 → **17/22**, **Overline** 자간 1.3 → **1**(Figma 텍스트 스타일 변경, 앱 전체 적용). 01-foundations 글자 표의 Title/M · Body/S · Caption Strong · Overline · Numeric/XL 값도 실제 토큰대로 고침
- **Body/M 글자 스타일**: 15/22 · −0.05 → **15/20 · 0.13**(Figma 텍스트 스타일 변경, 앱 전체 Body/M에 적용)
- **6.1 Profile 기온**(1094:24027): Numeric/XL 72 → **80**(홈 Weather Card는 72 그대로)
- **댓글 이름 = @username**(Comment 132:4846): Avatar 32 → 40, 이름 Body/S Strong → Body/M Strong, 본문 Body/S fg/secondary → Body/M fg/default. 3.8 답변 이름도 @username
- **닉네임 기능 삭제**: 9.2 Edit profile의 Display name 입력칸 삭제(저장도 안 함). 9.1 프로필 카드 = @username + "Edit profile"
- **1.3 Profile setup 삭제**: 첫 로그인 때 Apple/Google 이름으로 @username 자동 생성 → 바로 1.3b. 단계 표시 STEP n OF 4 → **OF 3**(9개 언어), 문구 `profileSetup.*` 삭제. 온보딩 완료 기준 = display_name → username
- **이름 = @username**: 게시물 · 작성자 · 차단 목록 · 저장 목록 등 이름 자리에 닉네임 대신 username
- **Comment Composer**(287:334): Avatar 40 다시 추가, 좌우 padding 16 → 20, 입력칸 높이 48 → **42**
- **Feed Post**(119:601 · 1219:18732): Actions · Caption 좌우 → **38**, Caption Body/M **1줄**, 캡션 없으면 숨김
- **Question Card**(469:10124): 1px border/default 추가, radius 32 → 16, 질문 Body/L fg/secondary → Body/M fg/default, 사진 radius 12 → 32, 아래 줄 좌우 21
- **5.1 음식 이름 박스**(1219:18385): padding 6 16 → 6 22, 폭 최대 300 → **150–322**. 길면 …로 자르지 않고 **왼쪽으로 흐른다**
- **5.1_0 레시피 단계 타이머**(1219:18053): Start timer → 탭 전환 대신 게시물 위에 타이머 화면을 푸시(`/cook-timer`, TopBar 뒤로 + 가운데 로고). 음식 이름 = **단계 내용**(전엔 요리 이름). 뒤로 → 그 게시물 같은 스크롤 위치
- **7.1 Action bar**: I ate this 오른쪽 타이머 버튼(Cook along) 삭제
- **Comment Composer**(287:334): 앞의 Avatar 32 삭제, 입력칸 좌우 padding 16 → **20**, 입력칸 1px border/default(7.1 댓글 · 3.8 질문 답변 입력)
- **Message 대화 안내**(1219:18052): 문구 → "Messages from accounts you don’t follow arrive as requests."(신고 · 차단 안내 문장 삭제), Caption 글자 → **박스**(폭 276, radius full, 0.8 border/strong, padding 6 15, Nav label fg/muted). 문구 `messages.requestNote` 9개 언어 변경
- **Message 대화 안내 박스 사라짐**: 메시지가 없을 때만 보이고, 첫 메시지가 생기면 위로 올라가며 페이드아웃(300ms) 후 제거
- **Feed Post Media**(119:620): 사진 카드 370×417(좌우 10) → **350×402(좌우 20)**, radius 32 그대로. 안쪽 padding 18 18 16 18 — Weather Tag 좌상단 16 → 18, Photo Counter 우하단 16 → **좌하단(left 18 · bottom 16)**
- **Feed Post 행 여백**(119:601): Header padding 12 16 12 20 → **12 21**, Actions 좌우 20 → **21** · gap 16 → **18**, Caption 좌우 20 → **25**, 글자 Body/S 1줄 → **Body/M(줄 높이 18) 2줄**. 문서의 Header 값(Avatar 32 · Name Body/S Strong · more 20)도 실제 화면대로 40 · Body/M Strong · 24로 고침
- **6.x 프로필 Weather card**: 날씨 줄 → 구분선 간격 14 → 12(홈 Weather Card와 같은 위치). 구분선 아래 간격 14는 그대로
- **2.1 Nearby card**: 글자 줄 사이 3 → **8**(Figma 131:4544), 위에 Overline "Eat this nearby" 줄을 문서에 반영
- **6.3 이번 주 한 줄**: 제목 "This week" + 날짜 범위 → **"Weekly Menu"만**(지난주 · 다음주에서도 그대로, 날짜 범위 없음). Month view는 글자 → `calendar-days` 아이콘(문서를 코드에 맞춤)
- **6.3 Fridge memo**: 칸 선택에 Shopping memo 포함(3개, 문서를 코드에 맞춤). 고른 칸의 상자에 border/focus 2 테두리
- **9.4 오늘의 픽 알림**: 알림을 끄면 서버 `push_tokens`의 위치(lat · lon · city · place)도 null로 지움
- **2.1 Home**: Today’s pick(Story Card) · Nearby card(Similar Bites) 삭제 — 홈은 Weather card(끼니 슬롯) + 날씨에 맞는 피드. 오버라인 → 제목 12 → 11(오버라인 2 안쪽), 제목 → Weather card 12 → 18. 2.5(위치 꺼짐)는 안내 카드 아래 피드, 2.7 스켈레톤에서 픽 · Nearby 자리 삭제
- **6.1 Profile**(1217:14479): 헤더 간격 홈과 같게(11 / 18), 카드 gap 14 → 12, 아바타 88 → 74(테두리 흰색 → border/default), 아이디 줄 높이 80, 상태 메시지 Body/S → Body/M, Follow · Message 버튼 → 높이 32 · radius 8 · 사이 6(Follow = bg/kick), 카드 → 탭 18 → 15, 탭 좌우 40 → 20, 탭 → 그리드 8 → 23
- **Switch**: 시스템 스위치 → 직접 그린 51×31(iOS 26에서 설정 행의 토글이 위 · 오른쪽으로 어긋나던 문제)
- **6.3 What you can cook now 빈 상태**(1217:15353): 안내 문구 → 점선 자리표시 카드 3장. 문구 `fridge.canCookEmpty` 9개 언어 변경
- **4.3-1 · 4.3-2 Special days**: 4.1b → 4.3-1(전체 명절 목록). 새 **4.3-2 명절 페이지**(1219:16713, `app/holiday/[key]`) — 그날 먹는 음식 카테고리로 거르는 그리드. Festive Card → 4.3-2(전에는 태그 4.2)
- **4.2 Tag**(826:14271): 공유 버튼 · 정렬 탭 · 정보 알약 · 끼니 필터 삭제. 제목 → 사진 카드 간격 6 → 16. 그리드 = 최신순 "LATEST · {카테고리}"
- **질문 저장**: Explore 질문 카드 오른쪽 아래 북마크 = 질문 저장 토글. DB `question_saves` 추가(20261128000000, RLS 본인만)
- **질문 카드 Me too · 카테고리 배지 삭제**(Explore · 3.7 목록 · 3.8 상세 · 3.x 피드)
- **Challenges 탭 Viral Bites**(1113:25966): Explore에서 옮김 — 전체 폭 180 카드 세로 3장
- **4.1 Community · Explore**(1113:25908): 섹션 위아래 32 · 사이 38. Story Card 400 → 420 + ⋯. Viral Bites 섹션 삭제. Popular today = 이름별 묶음 순위 → **게시물 카드**("I ATE THIS · n" 많은 순, 사진 80 · ⋯). Neighbourhood questions 카드 = 아바타 40 · Body/L · 사진 · 답변 수 · 공유(카테고리 · Me too 없음) + 빈 상태 문구. Food Card ⋯. ⋯ = 신고 · 차단(차단 후 전체 새로고침). 문구 `community.area.questionsEmpty` 9개 언어 추가
- **8.2 Auto context**(303:403): Lucide 날씨 아이콘 22 → 3D 날씨 이미지 53, 둘째 줄 "From your photo · {when} · Tap to edit" → 시각만("Today 7:20 PM")
- **8.2 Type**: "Travel" → **"Eating Out"**(Figma 400:9707). 문구 `share.types.travel` — en · ko(외식) · es(Comer fuera) · ja · zh-TW(外食) 변경, pt-BR · id · th · vi는 이미 '외식' 뜻이라 그대로. 저장 값은 `travel` 그대로
- **라이트 모드 고정**: 기기 다크 모드를 따르지 않고 항상 Light. 9.1 Settings의 Appearance 행 삭제(앱 설정값 `appearance`도 없앰)
- **지역 이름 언어**: 게시물 지역을 보는 사람의 앱 언어로 표시. DB `foods.place_names`(jsonb) 추가 — 20261127000000

## v1.8.5 — 2026-11-20 (전역 날씨 배경 · Weather Card · 타이머 · 앱 아이콘)

- **날씨 모션(WeatherMoodLayer)**: 무드별 느린 배경 모션 값을 정함(비 1.2–2초 · 투명도 0.15–0.35 · 10°, 눈 8–14초 · 깊이감, 구름 40/60/90초, 맑음 빛 번짐 1 → 1.06 · 8초 + 떠오르는 빛 입자, 번개 6–14초 · 최대 0.35, 밤 = 입자 60 % · 별 0.3 ↔ 0.8). 입자 상한 비 60 · 눈 40 · 기타 20. 무드 변경 크로스페이드 800/1200ms. Reduce Motion = 정지 한 장, 번개 없음. 개발용 무드 미리보기(홈 로고 길게 누르기)
- **전역 날씨 배경(WeatherBackdrop)**: 탭마다 따로 있던 wash · 날씨 효과 → 앱 루트에 하나. 탭 전환 · 푸시 · 뒤로가기에서 모션이 처음부터 다시 시작되지 않음. 네 탭(투명 배경)에서만 보이고, 다른 화면에서는 300ms 페이드아웃 후 멈춤 → 돌아오면 이어서 재생. 2.6은 wash만(모션 없음)
- 2.6 Mood wash: 저녁 기본 톤 → `Mood/overcast`(Figma 108:3298과 맞춤)
- **2.1 Weather Card**: 350×285 → 350×307, padding 18 20 → 18 20 17, gap 14 → 12, 가운데 정렬. 기온 padding 위 1 · 아래 4 → 위 0 · 아래 2. 3D 날씨 아이콘 56 → 64. Picks head Caption Strong → Overline, Picks head → 8 → Meal timeline 묶음. 타임라인 = 카드 안쪽보다 양쪽 13 넓게, 칸 사이 4 → 2(칸 74 → 82). Meal Slot padding 8 0 10 0 → 8 4 10 4, 라벨 Overline → Caption Strong, 썸네일 46(코드 60) → 74, 빈 칸 `+` 18 → 36
- Figma: Weather Card 원본(136:4716)에 2.3 인스턴스의 정렬 · 패딩 오버라이드를 옮겨 2.1 · 2.2 · 2.3 · 2.6에 같이 적용
- **5.1 Kitchen timer**: 큰 링 선 12.65 → **19**(1.5배). 음식 이름 Display/M “…”(링 위) → 링 아래 **반투명 알약 박스**(Display/Quote, 이름이 있을 때만). **링 손잡이**(흰 점 + 빛 번짐 + 중심 쪽 바늘, 마지막 10초 맥박) 추가. **Reset all** 추가(확인 후 모든 타이머 초기화). "15s" 배지 bg/kick 원 → bg/emphasis 알약(Tagline). Active timer 위 30 → 22. Numeric/Timer Outfit Light 52/52 → **Fraunces SemiBold 52/58 +2**
- **5.1-1 첫 화면(타이머 없음)**: 안내 문구 삭제, 빈 트랙 + 컨트롤 3개(눌리지 않음). 타이머는 Add Timer로만 추가
- **5.2 끝남**: 큰 링 · 00:00 fg/done → fg/success, "{label} — done"(위) → "DONE"(아래)
- Figma: 타이머 화면 5개 링 두께 · 손잡이 · 5.2 링 fg/success 반영, 5.1-1을 첫 화면 모양으로, 15s 배지 · Reset all 테두리를 모든 타이머 화면에 맞춤, `icon/play` 컴포넌트 추가
- **Toast**: 아이콘 `acorn` 18(fg/inverse) → `acorn-color` 24
- **6.x 프로필 헤더**(126:4345): 날씨 줄을 홈 Weather Card와 같게(H/L · until 두 줄, 기온 padding 0 8 2 8, 3D 아이콘 56 → 64), 이름 → 핸들 간격 6 → 2, 카드 → 탭 12 → 18, 내 프로필 탭 아이콘 → **글자 탭**, 순서 Dishes → Diary → Saved → **Dishes → Saved → Diary**
- Figma: 07 Dish 샘플 요리를 김치찌개(사진은 훠궈) → **해물파전**(사진 Unsplash · sehoon ye, 출처 메모를 7.1 위에 둠) — 제목 · 설명 · 재료 · 단계 · 칼로리 · 댓글 · 7.3/7.4 Hero · 공유 미리보기
- **앱 아이콘**: 3D 도토리 + 유리 그라데이션(Figma 1065:22998). iOS 1024 · Android adaptive(배경 · 전경 · 단색)
- Display/Quote 자간 표기 −0.25 → −0.5(Figma · 코드와 맞춤)
- 문구 키 추가(9개 언어): `timer.resetAll` · `timer.resetAllTitle`. `timer.idleHint`는 이제 쓰지 않음

## v1.8.4 — 2026-11-20 (3D 날씨 아이콘 · 타이머 디자인 반영)

- **3D 날씨 아이콘**: Weather Card의 56 자리(홈 2.1 · 프로필 헤더 · Nearby)를 무드 오브(무드 top 35 % 원 + Lucide 28) → **3D 이미지만**(원형 배경 없음)으로. 18개 무드 이미지 `assets/weather3d/{mood}@2x/@3x.png`(Figma Weather 3D 1037:228에서 내보냄) · 코드 `WEATHER_3D`. 날씨 없음은 bg/muted 원 + `cloud` 그대로. 24 이하 작은 아이콘은 Lucide 유지. 앱을 열 때 지금 날씨 이미지만 미리 불러옴
- Figma: Weather Card 136:4508 · Profile Header 3개 변형(614:13901 등) · Weather Now 363:8179의 날씨 아이콘을 3D 비 이미지로(이전 아이콘은 숨김). Weather Now는 28 크기 그대로
- **5.1 Kitchen timer**: 큰 링 196.8 · 선 18 → **220 · 12.65**, 링 → 컨트롤 간격 24 → **28**, **Add Timer** 버튼 bg/inverse(어두운) → bg/subtle + 1px border/default + Elevation/1, 아이콘 · 글자 fg/default
- Figma: 타이머 링 프레임(`ring` · `Active timer` · `controls`)의 내용 자르기를 꺼서 링 가장자리와 버튼 그림자가 잘리지 않게(Screens · Timer Card)

## v1.8.3 — 2026-11-19 (TabBar 슬라이드 숨김 · 탭 상태 유지 · 활성 알약 이동)

- **TabBar 축소(Minimized · 48 원) 삭제** → 스크롤하면 바 전체(캡슐 + FAB)가 아래로 숨는 방식(유튜브식). 손가락을 따라 움직이고, 멈추면 마지막 스크롤 방향으로 spring 스냅. 맨 위 · 맨 아래 · 탭 누름 · 화면 진입 때는 항상 보임. Reduce Motion = 200ms 스냅만
- **탭 전환 모션**: 본문 페이드(200ms) 삭제, 화면은 즉시 바뀜. 활성 알약(bg/accent-subtle 82 % · glass/stroke-strong 0.5 · Elevation/1 Low)이 220ms ease-out expo로 새 탭으로 이동하고, 아이콘 · 라벨 색은 알약을 따라 크로스페이드
- **탭 상태 유지**: 네 탭이 한 Tabs 안에서 살아 있음(스크롤 · 데이터 유지). 지금 탭 다시 누르면 맨 위로. 푸시 화면의 TabBar를 누르면 그 화면을 닫고 탭으로. 탭 전환만으로는 3분 안에 다시 불러오지 않음
- 2.1 Weather Card Now: 기온 padding **위 1 · 좌우 8 · 아래 4**(Figma 883:13643), 상태 아래 H/L · until 두 줄
- 7.5 Send to: 7.1에서 시트를 여는 연결 삭제(파일만 남음)
- Figma: **TabBar 12:182 · CreateFAB 12:193을 앱 모양으로** — 캡슐 286×62 + 0.5 테두리, 탭 균등 폭 · 높이 54, 활성 알약 bg/accent-subtle 82 % + glass 테두리 + Elevation/1, 라벨 투명도 60 % → 100 %(활성 fg/accent · 비활성 fg/default), FAB 56 → 62 + 0.5 테두리. CreateFAB `State=Collapsed` 삭제(쓰는 곳 0)

## v1.8.2 — 2026-11-12 (Diary 재구성 · 이번 주 한 줄 · 식단 계획)

- 6.3 Diary 순서를 **이번 주 한 줄 → 월 요약 한 줄 → Fridge memo → Shopping list**로. 기존 "This week’s meals" 카드(가로 스크롤 7장)는 삭제하고 이번 주 한 줄로 합침
- **이번 주 한 줄** 추가: 로케일 주 시작 7칸 · 오늘 칸 border/focus · ‹ ›로 지난주/다음주 · "Month view". 지난 날 = 날씨 + 내가 만든 요리 사진, 오늘·앞으로 = 예보(아이콘 · 최고기온) + 계획한 요리, 없으면 `+` → 그날 식단 시트(예보로 추천 3개 + 저장한 요리). 길게 누르면 계획 삭제(확인)
- **월 달력을 화면에서 빼서 Month view 팝업**(타이머 팝업과 같은 모양)으로. 기능(내가 만든 요리만 · 날짜 → 목록 → 7.1)은 그대로. `Diary Day`는 이 팝업에서만 씀
- **월 요약 카드 → 한 줄**(아이콘 16 + Body/S, "{month}, mostly {날씨} · You cooked …", 요리 없으면 "A quiet {month}"만)
- Fridge memo: **"What you can cook now"를 냉장실/냉동실 상자 아래로** 이동
- 7.1 `more` 메뉴의 **Add to meal plan**(오늘 + 6일 · Lunch/Dinner) 문서화. 식단 계획은 기기에만 저장(AsyncStorage, 30일 지나면 삭제) — 06-data-model에 `PlanItem` 추가
- 문구 키 추가(9개 언어): `diary.thisWeek` · `diary.prevWeek` · `diary.nextWeek` · `diary.monthView` · `mealPlan.removeAsk` · `mealPlan.planDay`. `mealPlan.title`은 이제 쓰지 않음

## v1.8.1 — 2026-11-12 (Community Figma를 앱에 맞춤 · 오늘의 투표 삭제)

- Figma: 4.1(19:818)을 **4.1 Community · Explore**로 — 공통 헤더(무드 wash · 로고 · 벨 · 날짜 · 날씨 제목) · 밑줄 탭 Explore · Following · Challenges · 검색 · **Our area**(오늘 인기 · 동네 질문 + Ask · 이웃 요리 · See more) · Holidays 더보기(`chevron-right`). 4.4(183:5713) · Challenges 탭(680:11155, 섹션 순서 This week → Your challenges …)의 상단도 같은 헤더 · 탭으로. 3.1(19:663)을 **3.1 Nearby list**(TopBar "Our area", 탭 · Weather now · TabBar 없음)로. 새 프레임 **4.1b Holidays around the world**(724:11491)
- **Explore 검색창 삭제**, Our area의 **Neighbours’ dishes(이웃 요리 3개) + See more 삭제** — Figma · 앱 · 문서. 그래서 3.1 Nearby list는 여는 버튼이 없다(화면 코드 · Figma 프레임은 남겨 둠). Explore Together는 더 이상 Our area 요리를 빼지 않는다. 문구 키 `community.seeAll` · `community.area.neighboursTitle` 삭제(9개 언어)
- **Today’s vote(오늘의 투표) 삭제** — Figma · 앱 · 문서 모두. DB `neighborhood_votes`와 함수는 남겨 두고 쓰지 않음. 투표 문구 키는 9개 언어에서 지움
- 문서: 위 Figma 프레임을 각 화면 링크로 연결하고 "코드 기준 · Figma 없음" 표시를 뺌. Figma에 남은 차이: Festive Card 배지(Figma = 아이콘, 앱 = 국기), TabBar 컴포넌트(이전 모양)

## v1.8 — 2026-11-12 (문서를 실제 앱(시뮬레이터 확인)에 맞춤)

v1.7.1 이후 앱에서 바뀐 것을 문서에 반영했다. **Figma에는 없고 앱에서만 바뀐 부분은 본문에 "코드 기준"으로 표시**했다(Figma 프레임은 이전 디자인으로 남아 있음).

**온보딩(00 · 01)**
- 1.1b 손글씨 편지 → **앱 소개 화면**(제목 + 2×2 기능 카드 + "Get started"). 9.8 "A letter from us"는 이 화면을 다시 연다
- 새 단계 **1.3b Taste**(좋아하는 태그 여러 개 → profiles.favorite_tags, 건너뛰기 가능) · **1.5 Daily pick time**(30분 단위 시간 휠 → 알림 권한). 단계 표시 STEP n OF 4
- 1.4 Location: "Why do we need this?" 안내 박스, 다음 단계가 1.5로

**공통**
- Paper(종이 질감) 오버레이와 토큰 삭제
- **ScreenHeader · ScreenWash**: Home · Community · Timer · Profile이 같은 헤더(로고 · 오른쪽 버튼 · 날짜·위치 · 날씨 제목)와 무드 wash를 씀. 마지막 날씨 값을 기기에 저장해 다음 실행 때 먼저 보여 줌
- **UnderlineTabs**(전체 폭 1px 30 % 선 + 라벨 폭 3px 막대, 200ms 이동) — Community · Profile · 4.2 · 4.3
- **TabBar = Liquid Glass**(캡슐 62 + FAB 62 → 스크롤 따라 48 원으로), 탭 전환 애니메이션 없음, 축소 모션이 손가락을 뒤따름(120pt · 250ms · 정착 320ms)
- 아이콘 `bookmark` · `message-circle` 새 모양, `notebook-pen` · `shield-check` 추가 사용

**Home(02)**
- Today’s pick: 같은 날씨 계열 **±1 °C** → 없으면 같은 계열에서 가장 가까운 기온 → 전체에서 가장 가까운 기온. **내 요리는 제외**, 1.3b 취향 보너스
- Today’s pick의 Acorn Tag = 도토리 토글
- 문서에서 Mood Prompt · 피드 헤더 · Similar 칩 삭제(앱에 없음). Nearby card 문구 "Similar Bites / You Might Like"
- 헤더 오른쪽 = 알림 벨(ScreenHeader)

**Community(03 · 04)**
- 탭 **Explore · Following · Challenges**. Global과 Nearby를 Explore로 합침
- Explore 순서: 검색 → Story of the day → **Our area(Today’s table in our area)** → Trending Bites → Holidays → Trending tags → Explore Together. 데이터가 없어도 섹션이 사라지지 않게 기간을 넓혀 채움
- **Our area**: Popular today(오늘 이름별 Top 3, 범위 넓히기) · Today’s vote(v1.8.1에서 삭제) · 동네 질문 3–5개(넓혀 채움) + Ask · 이웃 요리 3개 + See more
- 새 화면 **3.1 Nearby list**(`/nearby-feed`, Our area 전체 목록 · 검색 결과) · **4.1b Holidays around the world**(명절 46개 2열)
- Festive Card: 명절 음식 사진 · 나라 국기 배지(세계 공통은 globe), 명절 46개 · 날짜 2026–2035 생성 스크립트
- 4.1 레이아웃을 Figma 19:818 간격에 맞춤(섹션 머리 → 내용 6/8, Story chevron, Country Card 국기 위치 · 아래 페이드)
- **4.2 Tag · 4.3 Country = v2**(사진 슬라이드 히어로 + 제목 카드 · 밑줄 탭 · 정보 알약 + 끼니 필터 · 동그란 카테고리 · TabBar). Figma v2 프레임 718:11114 · 718:11248
- **DM 다시 들어감**: 4.5 Message 버튼 → 4.11 대화, 받은 대화함 · 요청, 9.5 "Who can message you"(대화함 · Send to 시트를 여는 버튼은 아직 없음)

**Timer(05)**
- 큰 링 선 18 · 작은 링 9, 프레임 단위로 부드럽게, 숫자는 초에 맞춤. **링을 0.35초 누르고 돌려 시간 바꾸기**(햅틱)
- 프리셋 8개, Add timer = 가운데 대화상자(Food Name 칸)
- 방금 시작한 타이머가 큰 링으로("Food Name"이 따라 바뀜)
- 끝나면: 3번 진동 + 앱 안 "— done" 토스트(시스템 배너 대신), 앱 밖은 Time Sensitive 알림. Running 카드는 Done 배지 · done 테두리 · 맨 위로. 상단 Done banner 없음

**Profile(06)**
- 공통 헤더 = 유리 프로필 카드(내 날씨 · 아바타 · 이름 · "Total acorns" · 상태 메시지) + UnderlineTabs. 내 프로필은 **아이콘 탭 Dishes · Diary · Saved**(Diary가 Saved 앞)
- Dish Tile 2열, Acorn Tag = 도토리 토글(내 요리 · 다른 요리사)
- Saved: 컬렉션 다시 씀 — "+ New" 가운데 대화상자, 길게 눌러 컬렉션 삭제, 요리 길게 눌러 컬렉션에 담기
- Diary: 내가 올린 요리만(I ate this 기록 제외). 아래 **냉장고 메모**(냉장실 · 냉동실, 7일 지난 재료 강조, 기기에만 저장) + "What you can cook now"(재료가 겹치는 공개 레시피 5개)

**데이터(06-data-model)**
- 새 마이그레이션 `20261111000000_nearby_questions_wide.sql`(한 단계 넓은 칸 질문) · `20261112000000_neighborhood_votes.sql`(동네 투표 + 결과 RPC + 주변 9칸 함수)
- `places-nearby`: 검색 범위를 반경 사각형으로 제한, 반경 밖 결과 제거, 캐시 키 v3
- messages · collections 테이블을 앱이 다시 씀

## v1.7.1 — 2026-11-05 (00–01 구현 · 문서를 Figma에 맞춤)

**문서 정정(Figma가 맞고 문서가 옛 값이던 곳)**
- 1.1 Splash: `droplet` 아이콘 → **Logo Lockup=Acorn**(Acorn Symbol 36×46 + 워드마크 + 태그라인). 배경 Ellipse 크기·위치(390, y 215) 명시
- 1.1b: Mark · spring ripples(물결 원 3개) → **다람쥐 Ongi 일러스트 119×119**(`ongi_clear.png`). 물결 퍼짐 모션 삭제(시트 올라오기만 남김). CTA card 패딩 · 캡션 2줄 명시
- 1.2: 버튼 순서 Google → Apple → **Apple(698–744) → Google(754–800)**. 버튼 위치 규칙 줄의 옛 좌표(Google 688 · Apple 632) 정정
- 1.3 · 1.4: 블록 간격 명시. 1.4 무드 오브(Gradient/Sunset 원) → **3D 날씨 아이콘 오브 220**, 도시 pill 규격, 예시 "17° Partly cloudy" → "17° Clear"
- Input(02-components): 필드 bg/muted → **bg/subtle + 1px border/default**(Focus 2px border/focus), 높이 56 · radius 20
- Logo Compact · Auth Button 내부 수치, 타이포 3개(Wordmark/Compact · Auth label · Handwriting) 추가

**구현 메모 추가**
- 1.2 로그인 처리(Apple 네이티브 + nonce, Google = Supabase OAuth PKCE, 리디렉트 `ongdalsaem://auth-callback`), 실패 문구
- 1.3 사진 업로드(Storage `avatars`), 1.4 도시 pill 데이터 출처
- 06-data-model: User ↔ profiles 컬럼 연결, 새 마이그레이션 `20261106000000_profile_display_name_avatars.sql`(display_name · handle_auto_generated · handle_changed_at · username 형식 · avatars 버킷)
- Auth Button 브랜드 색은 팔레트 예외(`thirdPartyBrand`)로 명시

**Figma에 남은 확인 사항(디자인 쪽 수정 필요, 코드는 토큰/규정 우선)**
- 1.4 프레임 배경이 토큰이 아닌 그라데이션(`#FAFAF9` → `#E6F4FF`) — 코드는 bg/default
- 1.2 Apple 버튼 인스턴스 외곽선이 `#747775`(Google 색)로 덮여 있음 — 코드는 컴포넌트 값 검정(HIG)
- 토큰 밖 간격: 1.1b CTA 왼쪽 패딩 22, 1.4 도시 블록 위 28, Button L 좌우 패딩 28

## v1.7 — 2026-11-05

**Figma 컴포넌트 정리(쓰는 것만 남김, 섹션별)**
- 삭제 17개: 아무 데서도 안 쓰는 아이콘 10(`minus` · `droplets` · `arrow-left` · `sliders` · `play` · `eye-off` · `sun-medium` · `droplet` · `cloud-moon` · `squirrel`) + 99 Removed 화면에서만 쓰던 6(`calendar` · `phone` · `footprints` · `bus` · `car` · `arrow-up`) + **Chat Bubble**
- 이동: **Question Card** Screens 04c → Components **08 Lists & content** · 새 섹션 **10 Weather mood**(Weather Mood — 이름 "ㅋ" → **Weather Mood**, Foundations의 **Mood Motif**)
- 결과(Components 페이지): 01 Brand 4 · 02 Icons 82 · 03 Actions 6 · 04 Inputs 11 · 05 Navigation 6 · 06 Cards 13 · 07 Photo tags 4 · 08 Lists 14 · 09 Comments & alerts 4 · 10 Weather mood 2. 남은 컴포넌트의 변형은 그대로(변형 단위로는 지우지 않음). 화면에서 원본을 잃은 인스턴스 0

**가이드 추가**: `guides/weather-3d-icon-prompts.pdf` — 날씨 3D 아이콘 18종(ChatGPT, 점토 · 진주빛 3D, Weather Mood 2.0 색, 얼굴 없음, 투명 PNG 600 @3x, `assets/weather3d/weather3d_{mood}.png`)

**Mood/cloudy(구름많음) → Pearl · Mist Blue · Silver Grey**
- 은회색 · 안개 낀 파랑 · 진주빛 흰색 블롭 + 아주 옅은 진주 광택(따뜻한 · 차가운 톤 각 1) 5겹. `mood/cloudy/top` = `#B9C2CC`. 이 스타일을 쓰는 곳(Onigiri · Pancake 챌린지, Seollal 카드, 4.10c Hero, 4.9 썸네일, Weather Mood 견본)에 자동 반영

**1.3 프로필 사진 잘림 수정**
- 원인: Avatar 컴포넌트 **Size=88 원본이 88×106**(세로로 길어 원이 아님)이고, 1.3에서는 112×102 틀이 잘라내고 있었음 → 원본을 **88×88**로 고침(인스턴스 7곳 자동 반영, 81로 줄어 있던 1곳도 88로). 1.3 아바타 = 9.2와 같은 **Avatar edit 96×96**(배지 64, 64), 잘림 없음

**화면 번호 정리(빈 번호 없이 순서대로)** — 이 CHANGELOG의 이전 항목 · 99-removed 문서는 옛 번호 그대로
| 섹션 | 옛 → 새 |
|---|---|
| 01 | 1.5 Profile setup → **1.3** · 1.6 Location → **1.4** (1.5 State · No name → 1.3 State) |
| 04 | 4.4 Tag → **4.2** · 4.6 Country → **4.3** · 4.5 / 4.5b / 4.5c Following → **4.4 / 4.4b / 4.4c** · 4.8 Cook profile → **4.5** · 4.9 Cooks in your weather → **4.6** · 4.20 Tables → **4.7** · 4.21 / 4.21b Table → **4.8 / 4.8b** · 4.24 Challenges All → **4.9** · 4.22 / 4.22b / 4.22c Challenge → **4.10 / 4.10b / 4.10c** |
| 06 | 6.6 / 6.6b Offline → **6.4 / 6.4b** |
| 08 | 8.3 Details(+ 8.3a–e) → **8.2**(+ 8.2a–e) · 8.4 Preview → **8.3** · 8.5 / 8.5b → **8.4 / 8.4b** |
| 09 | 9.9 Help & policies(+ 9.9a–c) → **9.8**(+ 9.8a–c) · 9.10 Delete account → **9.9** |
- 그대로: 1.1 · 1.1b · 1.2 · 2.x · 2.1c · 3.x · 5.x · 6.1–6.3 · 7.x · 8.1 · 9.1–9.7. 99 섹션 프레임 이름 앞에 "× "(옛 번호 표시). 가이드 파일 이름(`9.9-help-policies-guide.pdf` 등)은 유지 — 안의 9.9 = 새 9.8. 앱 코드 주석(FollowingView.tsx) 4.5 → 4.4

**Weather Mood 2.0 — 메시 느낌 그라데이션**
- `Mood/*` 18개 스타일을 한 장 linear에서 **기본 페이드 + radial 블롭 2–3개**로 다시 디자인(브랜드 팔레트, 보라 없음, 아래는 항상 크림). `mood/<key>/top` 변수 새 값, `base`는 모두 `#F5F2ED`
- 새 **Mood Motif** 컴포넌트(18 변형: 해 고리 · 별과 달 · 빗줄기 · 번개 · 눈 점 · 안개 선 · 아지랑이 · 바람 베지어 등)와 Foundations 견본 보드 **Weather Mood 2.0 · Gradients**
- 화면 적용: 홈 · Nearby Mood wash 11곳(2.1 · 2.1c · 2.7 · 3.1 · 3.3–3.6 = rain, 2.2 = clear, 2.3 · 3.2 = snow)을 스타일 α0.85로, 4.22 · 4.22b · 4.22c Hero · 2.1c 배너 · 4.24 썸네일(복사된 옛 색)을 스타일에 연결. Challenge · Festive 카드는 스타일이라 자동 반영
- 같이 수정: 변수에 연결된 색인데 실제 저장 색이 회색(0.5)으로 남아 있던 칠 8곳(4.22 제목 등 — 화면에서 흐리게 보이던 원인) 정리

**화면 최소화(v1 범위 축소)** — 뺀 화면은 Figma **99 Removed in v1** 섹션과 [04-screens/99-removed-in-v1.md](04-screens/99-removed-in-v1.md)로 옮김(연결 없음)
- 이메일 로그인 제거: 1.2b · 1.3 · 1.4 · 1.4b + 상태 4개. 1.2 = Google · Apple 두 버튼(Apple이 y 744–800), 9.3 Password 행 · 9.10 비밀번호 입력 숨김(재인증 시트로)
- DM 제거: 4.11 · 7.5, 4.8 Message 버튼 · Feed Post Direct(`send`) · 7.4 Send in app · 9.5 WHO CAN MESSAGE YOU · "Messages" pill · 2.8 메시지 알림 숨김
- 마케팅 동의 제거: 9.9e, 9.4 ADS & EVENTS · 9.9 Marketing consent terms 행 숨김
- 컬렉션 제거: 7.6 · 7.6b — Save = 저장 토글
- 길찾기 제거: 2.4b — 식당 카드 → 기기 지도 앱
- 테이블 탭 제거: 4.21c · 4.21d, 4.21 · 4.21b 탭 줄 숨김
- 합침: 4.12 명절 → 4.4 태그 템플릿(날짜 헤더, Festive 카드 링크 5개 → 4.4) · 4.3 나라 전체 → 삭제(4.1 Trending by Country See all 끔) · 9.9d → 공통 연결 오류 · 2.2 · 2.3 → "(example of 2.1)" · 4.23 Eat together → 99 섹션
- 프로토타입: 뺀 화면으로 가던 연결 36개 삭제, 5개 재연결

**도토리 = 반응, 숟가락 = 기록**(같은 날 조정) — 문구는 최종 **"I ate this · 12" / "You ate this · 13"**, 7.1b = "State · Ate it", 알림 "ate your …"(아래 "I made this" 문구는 같은 날 되돌림)
- 7.1 하단 버튼(Acorn Button Bar)을 **기록 버튼**으로: `acorn` → **`utensils`**, "I ate this · 95" → **"I made this · 12"**, Eaten "You made this · 13". 7.1b 이름 "Acorn given" → **"Made it"**, 토스트 "Added to your diary · the cook will see you made it.", 사진 위 Acorn Tag는 Default 95로 되돌림
- 2.8 알림 문구: "ate your" → "gave acorns to your"(도토리) / "made your"(`utensils`, 기록)
- DB 역할: likes = 도토리 반응, food_eaten_logs = I made this 기록

**하트 → 도토리 하나로**
- Action Count에 **Acorn · Acorn given** 변형 추가, Feed Post Actions의 Like → **Acorn**(27개 인스턴스, 숫자 = 그 게시물 도토리 수). Feed Post 사진 위 Acorn Tag 숨김(숫자 중복)
- 하트 아이콘 정리: 무드 칩 Cozy `heart` → `coffee`(17곳), 태그 Comfort → `soup`, 9.4 "Acorns on your dishes" → `acorn`. 문서 · 추천 점수 · 데이터 모델에서 likes 삭제

**게시물 사진 날씨 상태 글자**
- Weather Tag에 **Condition · Show condition** 속성 추가. Feed Post 사진(27곳)에서 켬 → "`cloud-snow` Snow −4°" (Rain 16 · Clear 4 · Snow 4 · Drizzle 3)

**07 Dish 화면 번호 다시 매김**(7.4b · 7.5 삭제로 빈 번호 정리) — 이 CHANGELOG의 이전 항목은 옛 번호 그대로다
| 옛 번호 | 새 번호 |
|---|---|
| 7.3 Comments sheet | **7.2** |
| 7.4 Report / block | **7.3** |
| 7.6 Share sheet | **7.4** |
| 7.7 Send to | **7.5** |
| 7.8 Save to collection | **7.6** |
| 7.8b New collection | **7.6b** |
- 7.1 · 7.1b는 그대로. Figma 프레임 이름 · 간격(470) 정리, 모든 문서 참조 변경. 가이드 파일 `guides/7.4-report-moderation-guide.pdf`는 이름 유지(안의 "7.4" = 새 7.3). 앱 코드 주석 2곳(ReportBlockMenu.tsx · moderation.ts)도 7.3으로

**9.9 Help & policies 하위 화면**
- 9.9에 **Help center**(HELP 맨 위) · **A letter from us**(ABOUT, → 1.1b) 행 추가. 하단 캡션에서 자리표시자 사업자등록번호 · Unsplash 문구 삭제, "Weather data by OpenWeather" 추가(844 → 882)
- 새 **9.9a Contact support**(주제 칩 · 메시지 · 스크린샷 · 자동 첨부 안내 · 메일 링크 · Send) · **9.9b Open-source licenses** · **9.9c Document sheet**(약관 · 개인정보 · 위치 약관 · 가이드라인 · 도움말 공통, 시행일 표시) · **9.9d 문서 오프라인** · **9.9e Marketing consent**(옵트인 · 야간 별도 · 동의 날짜)
- **9.9b · 9.9e 오류 수정**: 그룹이 본문 폭을 채우지 않고 좁게 접혀 행 글자가 세로로 쪼개지고 회색으로 보이던 문제 → 그룹 FILL + ListRow 다시 배치(9.1과 같은 행 배경). 9.9b "Weather data by OpenWeather" 2줄 → 라벨 OpenWeather · 값 Weather data. 9.9e 프레임 이름이 빈 칸이던 것 복구. 9.9a 칩 "Report content" → "Report"(한 줄)
- DB `20261105010000_support_and_marketing.sql`(apply: `supabase/ongdalsaem_apply_20261105_support.sql`) — support_tickets, 마케팅 동의 컬럼 + 기록

**남은 상태 화면**
- 새 **4.21c Table · Questions** · **4.21d Table · About**(규칙 = Ingredients List 형식, Leave table) — 4.21 · 4.21b · 4.21c · 4.21d 탭끼리 연결
- 새 **4.22c Challenge · Ended**(Pancake Sunday, CTA 없음) — 4.24 ENDED 행 → 4.22c
- 새 **3.7b State · Location off**(Turn on location → 9.5)

**이름 · 아이콘 정리**
- 상단 제목 "World tables" → **"Community"**(3.1–3.6 · 4.1 · 4.5 · 4.5b, 9곳). 4.5 헤더 "New on your tables" → **"From people and tables you follow"**. "tables"는 Tables 기능 이름으로만 쓴다(FESTIVE TABLES 라벨은 유지)
- 반응 아이콘 구분: Question Card **Me too** `heart` → `users`, 3.8 **Helpful** `heart` → 새 아이콘 **`thumbs-up`**(Lucide). 하트는 게시물 좋아요에만
- Question Card에 **Source icon**(INSTANCE_SWAP): 동네 질문 `map-pin`, 테이블 질문 `utensils`
- **7.4b State · Report sent 삭제** — 7.4 Report → 2.1 + 신고 토스트(문서 7.4에 토스트 문구)

**Following 피드 나누기**
- 4.5에 **All · People · Tables** 칩(기본 All), 테이블에서 온 글 위에 **"from #SoloMeals"** 줄(`utensils`, → 4.21b). 같은 테이블 글 3개 연속 금지, Suggested는 게시물 5개 뒤
- 4.22 · 4.22b **How it works**: 검정 번호 pill(번호가 잘 안 보임) → 7.1 재료 목록과 같은 Ingredients List 형식(Join · Cook · Post), 빈 제목 글자 문제도 함께 해결
- **04c 가독성 점검**(WCAG 대비 계산): `bg/primary`가 검정(#1B1C22)인데 연한 배경처럼 써서 글자가 안 보이던 4곳 → **bg/accent-subtle** — Question Card Category pill, 3.7 안내 박스, 4.23 Meeting safely(대비 1.0 → 16), 4.24 Closing soon 배지
- 그라데이션 위 fg/secondary(대비 2.5) → fg/default: 4.22 · 4.22b Hero 설명, 2.1c Challenge Banner 메타
- "Asker’s pick" · "You’re in" 초록 글자(대비 3.5) → 글자 fg/default + 초록 `check` 아이콘
- 4.22 · 4.22b Latest entries 숫자 612 → 1,104(위 Entries 통계와 맞춤)
- **fg/muted** 라이트 값 stone/500 #7E7972 → 새 **stone/550 #716C65**(작은 회색 글자가 bg/default 위 3.9 → 4.5 이상). 다크 값(stone/400)은 그대로. stone/500은 팔레트에 유지
- **9.5 박스 모서리가 끊겨 보이던 문제**: Radio Row의 사방 1px 테두리가 박스 radius 16에 잘림 + 행 배경 없음(흰 화면 위 흰 박스) → 9.1과 같은 패턴(행 bg/default, 테두리 없음, 간격 0). 9.5 WHO SEES · MESSAGES · BLOCKED, 9.6 Language 행 11개도 같은 문제라 함께 수정
- **전체 검토(86화면)**: 끊긴 프로토타입 링크 0 · 화면 밖으로 나간 요소 0 · 빈 텍스트 0. 토큰 밖 값 정리 — 원/알약 모양 radius(36 · 28 · 18 · 7 · 6 · 5 · 3, 그래버 · 스켈레톤 · 아이콘 원) → 999, 10 → 12(7.8 커버 · 8.3a/8.3c 입력칸), 14 → 16(7.8b · 8.3b), 1.3 Checkbox 6 → 4, 간격 18 → 16 · 11 → 12 · 5 → 6. 4.5c 아이콘 원 패딩 21 → 72 고정, 4.22 · 4.22b · 4.23 하단 CTA 114 → 112(16/40). 03 섹션이 3.1을 감싸게 넓힘. 유지: Input 계열 radius 20(컴포넌트 값), 지도 그림(2.4b), 안전 영역 34 · 시트 시작 위치 같은 구조값
- 새 **4.5c State · No tables yet**(Tables 칩 + 테이블 없음 → Browse tables)
- Timer 탭은 그대로 유지

**동네 질문 · 위치 공개**
- 3.7: 질문의 장소 이름이 9.5 Shared precision을 따르도록 변경(전에는 설정과 무관하게 동 단위로 보였음). pill "Your area shows as Mangwon-dong" + **Change** → 9.5, 안내 문구에 "never your exact location" 추가
- 보는 범위는 서버에만 있는 약 5 km 칸으로 계산. DB `20261105000000_question_area_privacy.sql`(apply: `supabase/ongdalsaem_apply_20261105_question_privacy.sql`) — 질문 작성은 `ask_question()`만, 목록은 `nearby_questions()`

**Food challenges — 빠진 화면 채움**
- 새 **4.24 Food challenges · All**(YOU’RE IN · RUNNING · STARTING SOON · ENDED). 4.1 "See all" → 4.24
- 새 **2.1c Home · In a challenge**: 홈 Story Card 위 **Challenge Banner**(→ 4.22b, Post → 8.1) — 4.22 "shows up on Home"가 실제 화면을 갖게 됨
- 04c 섹션 틀이 496×496이라 화면이 밖으로 나가 있던 문제 → 모든 화면을 감싸게 넓힘

## v1.6 — 2026-10-30

**Community — 같이 쓰는 공간**(새 섹션 04c [467:9853](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=467-9853))
- **Tables**: 4.20 Tables · Browse, 4.21 Table · #SoloMeals, 4.21b Joined(토스트 + Post to table FAB). 4.5에 **Your tables** 줄(테이블 pill · Browse tables) 추가 — 들어간 테이블 게시물이 Following에 나온다
- **동네 질문**: 3.7 Ask the neighborhood, 3.8 Question 상세(Asker’s pick · Helpful · Composer). 3.1에 Ask 줄 + Question Card 추가(높이 928 → 1148). 새 컴포넌트 **Question Card**
- **Food challenges**: 4.22 Challenge 상세(Ends in · Cooking · Entries, Closing soon 배지, How it works, Latest entries), 4.22b Joined(Your progress, Post my entry → 8.1). 4.1 Challenge 카드 연결 4.4 → **4.22**, Join 보류 해제
- **Eat together**: 4.23 — **Phase 2** 설계 참고만(연결 · DB 없음)
- DB: `20261030020000_tables_questions_challenges.sql`(apply: `supabase/ongdalsaem_apply_20261030_community.sql`)

## v1.5 — 2026-10-30

**01 Sign in & setup**
- 1.2를 **보편적인 시작 화면**으로: 위 음식 사진 + 로고 · 문장, 아래 Apple · Google · **Continue with email**(검정). 이메일 입력은 새 **1.2b Log in with email**로 분리(옛 1.2 폼 재사용, Forgot · Create an account 링크 복구)
- **검정 주 버튼 위치 통일**: 01 전 화면 y 744–800 고정(`Block · Button (fixed)`, 고정 요소). 1.6은 Ghost 버튼을 그 위 680에
- 1.3: 약관 줄이 오른쪽 여백 밖으로 나가던 문제(359 → 350 FILL, 글 줄바꿈), 빈 사각형 → 체크된 Checkbox
- 1.4 Send reset link · 1.4b 뒤로 → 1.2b

**00 Launch**
- 1.1b: 스크롤 없이 한 화면(969 → 844) — 편지·문장 짧게, 마크 84, CTA 카드가 142폭으로 줄어 있던 문제 → 전체 폭, Skip이 시트 밖으로 나가던 문제 수정, Eyebrow 2개 삭제

**사진 위 태그**
- 6.1 Dish Tile만 Weather · Acorn Tag **Size=L**(18곳)
- 모든 태그를 사진 **아래쪽 양 끝**으로(Dish Tile 날씨 태그가 왼쪽 위에 있던 것 → 왼쪽 아래, 오른쪽 태그는 폭이 달라도 오른쪽 끝 맞춤). 228곳 확인
- 새 **Flag Tag**(국기 이모지, 높이 24 = Weather Tag L, Noto Color Emoji) 14개국 → Country Card의 `#Japan` 칩 대체(4.1 · 4.3), Challenge 카드

**Eyebrow 정리**
- 제목 위 장식용 대문자 줄 삭제: 홈 Story · Pick · 피드 헤더, 2.4, 4.1 전부(FESTIVE TABLES만 유지), 4.3 · 4.4 · 4.6 헤더, 4.5 · 4.5b · 4.9, 7.x · 8.4 hero "RAINY · 12° · DINNER", 1.1b. 정보가 있는 라벨(설정 그룹 · 알림 그룹 · 표 머리줄 · 날짜 · 썸네일 날씨 메타 · STEP)은 유지
- 4.1 SectionHeader 제목: "Food challenges", "Trending tags"

**04 Community**
- Food challenges 카드 새 디자인: 카드 전체 Mood 그라데이션, 국기 + 남은 기간 pill, 2줄 제목, 참여자 아바타, 원형 Join(기능은 보류)

**07 Dish**
- **7.1 오류 수정**: More from Minji 줄이 시트를 576폭으로 늘려 화면 밖으로 넘치던 문제(7.1 · 7.1b · 7.3 · 7.4 · 7.6–7.8b) → 줄 390 고정 + 가로 스크롤. Nearby 삭제 후 남은 빈 간격 32 삭제
- 7.4: 신고 사유 9개(★ Nudity/sexual · Child safety/illegal · Hate/violence · Someone else’s photo 추가, 급한 순), Radio Row 기본 높이 56 · 간격 0(시트 y 96). **오류 수정**: 시트가 화면 아래 38px를 비워 두던 문제, 그래버가 왼쪽에 붙어 있던 문제(Comments Sheet도)
- 추가 **7.4b State · Report sent**(홈 + 신고 토스트), 2.8에 "게시물 조치" 알림 행

**01 다시 검토(같은 날)**
- 1.2b 제목 위치 146 → 118(다른 화면과 같게), 숨긴 로고 레이어 삭제 · 1.2 제목 Display/M → Display/L
- 1.3 비밀번호 helper가 입력칸 오른쪽(375)으로 넘치던 문제 → Input 컴포넌트 4개 변형의 Helper를 FILL + 줄바꿈
- 1.5 handle 문구에 텍스트 스타일 적용(Caption + handle Caption Strong), 1.5 아바타 · 1.6 오브/도시 · 1.2b 하단 링크를 패딩(139 · 85 · 74 · 105)이 아니라 가운데 정렬로
- 토큰 밖 값 정리: 1.1b 시트 radius 36 → 32, CTA 22 → 24, 간격 18 → 16. 7.4 Radio Row를 임의로 줄였던 48 → 기본 56

**추가 수정(같은 날)**
- Flag Tag: 국기 이모지가 Figma에서 렌더링되지 않아(회색 pill만 보임) **국기 이미지(20×14, 퍼블릭 도메인)**로 교체 → 4.1 · 4.3 · Challenge 카드에 보이게 됨
- Feed Post Media: Weather · Acorn Tag를 **위쪽 양 끝**으로, Photo Counter를 **오른쪽 아래**로(서로 위치 교체, 컴포넌트에서 바꿔 홈 · 4.5 등 모든 피드에 적용)
- 01: 버튼 비활성 상태 화면 5개 추가(1.2b Empty · 1.3 Incomplete · 1.4 Empty · 1.4b Too short · 1.5 No name), 섹션 아래 STATES 줄

- 1.2 버그: 프레임 배경 변수 값이 검정으로 저장돼 아래쪽이 검게 보이고 제목·버튼이 묻히던 문제 → bg/default(크림)로 다시 연결. 같은 원인의 칠 4곳도 복구(Icons · 3.4 · 8.4 · 1.1b). 사진 520 → 420으로 줄여 글이 사진 위에 겹치지 않게, 약관의 Terms · Privacy Policy 강조

**코드 · DB**
- `supabase/migrations/20261030010000_moderation.sql` + SQL Editor용 `supabase/ongdalsaem_apply_20261030_moderation.sql`
- 앱: 신고 사유 9개(`src/services/moderation.ts` · `ReportBlockMenu.tsx`), 메모(note) 지원, 신고 후 "within 24 hours" 안내 + 뒤로

## v1.4 — 2026-10-30

**00 Launch**
- 1.1b Welcome letter 새 디자인: 선셋 띠 + 편지 시트(그래버 · Skip) · **옹달샘 물결 마크**(원 3개 + 샘 + 도토리) · "— A NOTE FROM OUR KITCHEN —" · Fraunces 문장 · 가운데 정렬 편지 · Gaegu 서명 · 도토리 장식선 · 어두운 **CTA 카드** "Share my first meal". 레퍼런스는 구성 아이디어만 참고(손글씨 카드 · 테이프 · 실링 삭제)

**04 Community**
- 4.1: **Trending tags + "More about comfort" 한 묶음**("#Comfort right now", 칩을 바꾸면 아래 카드가 바뀜 — 칩의 4.4 연결 삭제)
- 4.1: Trending by Country 아래 **Food challenges**(나라별 해시태그 이벤트 4개, Join) 추가 → 카드 · See all → 4.4. 마지막 섹션 아래 Tab bar 여백 120
- Country Card: 나라 해시태그 칩 → **사진 좌상단(12, 12)** 고정(4.1 · 4.3 모든 카드)

**07 Dish**
- 7.1 · 7.1b · 7.6–7.8b: **Nearby(Eat this nearby) 삭제**(7.1 2007 → 1791, 7.1b → 1892)
- 7.3 · 7.4: 뒤 화면을 사진 한 장 → **실제 7.1 화면**으로, 딤 = overlay/scrim(다크 모드 대응). 7.3 댓글 아바타를 Jae · Hana · 나(Jiyu) 사진으로
- **7.5 State · Blocked 삭제**(옛 Discover 레이아웃이었고 차단 결과는 토스트로 충분) → 7.4 Block → 2.1 + 토스트. 섹션 빈자리 정리
- 7.4 신고 처리 가이드 PDF(docs/guides)

**08 Share**
- 섹션을 MAIN FLOW / 8.3 SUB-SCREENS(폼 순서) / STATES로 다시 배치
- 8.3 · 8.3e · 8.5 · 8.5b: **Type을 Dish name 위로**. 8.3e "Where did you eat it?" 입력칸 삭제 → **설명 칸이 Travel일 때 "Where did you eat it?"으로 바뀜**
- 8.3 Recipe 행에서 kcal 삭제("6 · 3 steps")
- 8.3a: 사용자 수정 반영(안내 + 공통 힌트를 맨 위로) · 안내 1줄 "Ingredients first, then steps. Amounts are optional." · 하단 CTA에 가리던 내용 여백 확보(Group padding-bottom 143)
- 드래그 아이콘 `icon/grip-vertical`(2×3 점) 추가 → 8.3a · 8.3c 18곳
- 8.3c: 시트가 화면 아래로 44px 넘치던 문제 수정(416, y 428), 힌트 1줄, Quick pick 한 줄 가로 스크롤, 뒤 화면을 새 8.3a로 교체
- 8.3b: 뒤 화면 폼을 새 8.3(Type 위치)으로 교체, 추가 중인 "Rain-soaked" 칩은 숨김

## v1.3 — 2026-10-30

**언어 · 콘셉트**
- 앱 언어 **English**로 통일 — 화면의 한국어 문구 전부 번역(Weather Mood 라벨 · 2.6 노트 · 2.4b 주소 · 9.4 광고 표기 "Ad" · 9.9 Privacy policy · 1.1b 편지). 남은 한글 = 9.6 언어 자체 표기(Noto Sans KR)뿐
- 다국어 앱: **9.6 Language** 추가(검색 · Use device language · 언어 목록), 9.1에 Language 행. 한국어 로케일 광고 표기는 "(광고)"
- UX 라이팅 콘셉트 한 단어 = **Gentle(잔잔하게)**

**사진 위 태그(07 Photo tags)**
- 모든 화면의 Weather Tag · Acorn Tag · Photo Counter → **XL**. Size **M 삭제**(Weather · Acorn L/XL, Photo Counter XL만). M 전용 stroke 1.2 예외 삭제
- XL 변형에서 끊겨 있던 속성 연결 복구(Weather Tag Temp · Weather icon, Acorn Tag Count). 이 때문에 화면의 태그 114쌍이 기본값(12° · 128)으로 보이던 문제 → 문서 값으로 다시 채움(문서에 없던 4.8 타일 · 7.x More from Minji · 3.5 · 4.12는 새 예시 값을 정해 문서에도 적음)
- Dish Tile: Temp · Weather icon · Acorns 속성 대신 **Weather Tag · Acorn Tag 노출 인스턴스**
- 18px 날씨·도토리 아이콘 stroke 1.5로 통일(441곳)

**아이콘**
- 추가: `icon/arrow-down`(Mood Prompt 보내기, 2.1 Mood Prompt 포함) · `icon/squirrel`(미니멀 다람쥐 얼굴) · `icon/fish`(Seafood)
- 사용자 아이콘 수정 후 최신본으로 교체하는 과정에서 아이콘 크기가 24로 초기화된 것을 컴포넌트·화면별 크기 표로 복원(정확한 원래 값이 필요하면 Figma 버전 기록 2026-10-30 00:30 이전 참고)
- Button: Glass · White 변형의 Label이 속성에 연결되지 않던 문제 수정

**01 Sign in & setup**
- 1.1 → 1.1b 1.2초 자동 이동(AFTER_TIMEOUT)
- 1.2: Apple · Google을 맨 위로, "or" 아래 이메일 폼. Apple/Google → 1.5
- 1.3: Confirm password 삭제(눈 아이콘으로 확인), 체크박스 "I’m 14 or older and agree to the Terms and Privacy Policy."
- 추가: **1.4b Set new password**(메일 링크 진입, 뒤로 → 1.2). 1.3–1.6 뒤로 → Back

**04 Community · Global**
- 섹션을 MAIN / BROWSE / TEMPLATES로 정리. **4.2 #Spicy · 4.7 #Vegan 삭제**(4.4 템플릿과 같은 화면) → 링크는 4.4로
- 4.4 = 태그 템플릿 + "COOKED IN 18 COUNTRIES" 해시태그, 4.6 = 나라 템플릿 + "Local now" 3칸 · "SIGNATURE DISHES"
- 4.1 국가 칩 → **풍경 칩**(All · Forest · Sea · Lake · Mountain · Countryside · City)
- 4.1 **FESTIVE TABLES** 추가(Halloween · Christmas · Chuseok · Seollal · Diwali) → **4.12 Festive · Halloween** 템플릿 추가(사진은 자리표시자)
- Country Card: Eyebrow 삭제, 나라 해시태그 Glass 칩 추가
- 4.3: A–Z 탭 삭제 → 검색 "Search countries or cities"
- 4.4 · 4.12 나라 칩 → 4.6, "+N" → 4.3, 4.12 카드 → 7.1 연결. 3.x · 4.1 · 4.5 · 4.5b · 5.x · 7.5의 `bell` → 2.8 연결(빠져 있었음)

**05 Timer**
- 5.1 링 = fg/accent(오렌지). 5.2 = 새 **세이지 done 토큰**(fg/done · bg/done-subtle · border/done, 프리미티브 sage 50–800)

**08 Share**
- 8.3 Meal **여러 개 선택** + Vegan · Seafood 칩, Mood **여러 개 선택**(1–3) + 직접 만든 무드 길게 눌러 삭제
- 8.3 **Type**(Home-cooked · Travel) 추가 → **8.3e Details · Travel**(Recipe 숨김, "Where did you eat it?")
- Calories를 8.3에서 **8.3a로 이동**(8.3 · 8.3e · 8.5 · 8.5b의 Calorie Field 숨김, Recipe 행 "6 · 3 steps · 420 kcal")

**09 Settings**
- 9.2: "Change photo" 버튼 삭제 → 아바타 **편집 배지**(32, `camera`) → **9.2b Choose a photo**(한 장 선택 앨범) 추가
- 9.5 다시 디자인: At a glance pill · WHO SEES YOUR NEW DISHES(+ Allow comments) · **WHO CAN MESSAGE YOU** · Location 캡션 · Blocked → Your data 순서
- 9.9 각 항목이 여는 화면 가이드 PDF(docs/guides) — 검토 후 화면 추가 예정

**코드 · DB**
- `supabase/migrations/20261030000000_dish_type_privacy_language.sql`: foods(dish_type · place_name · allow_comments · region_precision), profiles(use_device_language · default_visibility · default_allow_comments · message_policy · location_enabled · shared_precision), 댓글 insert가 Allow comments를 따르게, start_thread가 "People I follow"를 따르게. SQL Editor용 `supabase/ongdalsaem_apply_20261030.sql`

## v1.2 — 2026-10-29

**프로토타입**
- 시작점 정리 16 → 14(주요 7 + 상태 7), 고정 요소 지정 25개 화면 추가(TabBar · Home Indicator 등), 푸시 화면 뒤로 14곳 → Back, 가로 스크롤 10곳 지정(줄 자체를 화면 폭 스크롤 컨테이너로, 가장자리까지)
- Weather Tag · Acorn Tag **Size=XL**(28) 추가 → 상세 게시물 hero(7.1 · 7.1b · 8.4 · 6.6b · 7.6–7.8b). Size=M 아이콘 stroke **1.2**. Photo Counter에도 Size M/XL 추가 → 상세 hero는 07 Photo tags 3종 모두 XL
- 홈 Story Card: "Why it fits now" · "Cooked by … · 40 min ago" 제거(Show focus · Show byline 속성 추가, 홈 2.x Off)

**전체 점검**
- 화면 67개 점검: 사진 없는 아바타 5곳(Story Card 요리사 · 4.1) 사진 채움, 시트 이름 정리(Bottom sheet), 깨진 연결 0
- 아이콘 1,324개 점검: CreateFAB의 분리된 `+`(아이콘 아닌 프레임) → `icon/plus` 인스턴스, 선 두께 규칙 위반 87곳 수정, 사진 위 Weather Tag 아이콘 색 fg/default → fg/on-photo 126곳, 5.2 Done banner 벨 색을 fg/accent 토큰으로
- Components 페이지를 화면 기준 9개 섹션으로 재정리: 01 Brand · 02 Icons · 03 Actions · 04 Inputs & selection · 05 Navigation · 06 Cards · **07 Photo tags** · **08 Lists & content** · **09 Comments, messages & alerts**. 각 컴포넌트 위 라벨을 "이름 · 사용 수"로 통일, 미사용 Badge 삭제. 문서 카탈로그도 같은 섹션으로

**화면**
- Story Card 사진이 카드 위쪽으로 밀려 비어 보이던 문제 수정(2.1 · 2.2 · 2.3 · 2.6 · 4.1 · Cover): 사진을 카드 fill로 넣어 높이와 관계없이 전체를 덮게 함
- 추가: **7.6 Share sheet** · **7.7 Send to**(Direct) · **7.8 Save to collection** · **7.8b New collection**. Feed Post Share · Direct · Save 16곳 연결, 6.2 "+ New" → 7.8b
- 8.3b 팝업 다시 디자인(아이콘 Head · 52 입력칸 + 글자 수 · Try 제안 칩 · "On your dish" 미리보기 · 버튼)
- Profile Header: Weather now pill이 화면 밖으로 나가던 문제 수정(Top row 왼쪽 padding 326 제거, 폭 FILL). "48 dishes" pill 삭제 → **Dishes 탭 "Dishes 48"**, 도토리 pill을 Handle 아래로(279 → 235)
- 8.3 Calories: 직접 수정하신 내용 반영 — Hint "· optional (a rough estimate)", helper 숨김(Calorie Field 기본값으로 올림, 8.5 · 8.5b 동일, 94 → 72)
- 6.1 Dish Tile 도토리 → 컬러(State=Eaten)
- Profile Header Top row에 **Weather now** pill(실시간 날씨·기온·위치, Show weather · Weather · Weather icon 속성). 4.8 = Osaka 14° cloudy, 6.6 = Last seen
- 추가: **6.6b State · Offline post**(6.6 카드 → 캐시된 게시물, 온라인 기능 비활성)
- 8.3 · 8.5 · 8.5b Calories에 "· optional"(Calorie Field Head에 Hint 추가)
- Weather Card Refresh = 아이콘만(32 원, "New picks" 글자 삭제)
- 2.6 Weather card를 2.1과 같은 규격으로("--°" · "No weather yet" · "Tap ↻ to retry", 326 → 285)
- 8.3b 다시 정리: Mood 줄이 팝업 위로 보이게 배치, 입력 Label "Mood name", 미리보기 칩 추가
- 8.3c 휠 → **숫자 직접 입력**(분 · 초 칸, 숫자 키패드), Quick pick 유지
- 8.4 Top bar: 7.1과 같은 Glass 뒤로 버튼 유지, 가운데 pill 높이 40 · Glass 효과로 맞춤
- Feed Post Actions 순서 Share ↔ Direct 교체(Like · Comment · Share · Direct ··· Save)
- 4.9 Suggested cooks + 4.10 Following → **4.9 Cooks in your weather** 한 화면(비슷한 날씨에 사는 사람, 요리 수 대신 받은 도토리 수, Follow/Following 함께). 4.10 삭제
- 4.5 · 4.5b Cook card 묶음 높이 100 고정 → 내용 맞춤(카드 176이 잘리던 문제)
- 4.8 · Profile Header: 도토리 아이콘 24 → 16(dishes 아이콘과 같게), "acorns received" → "acorns", **Show settings** 속성 추가(4.8은 Off로 빈 줄 숨김)

**컴포넌트**
- Weather Tag → 세트(Size M/L), Acorn Tag에 Size M/L 추가. L(높이 24 = 하트 박스) = 홈 · 상세, M(21) = 그리드 · 프로필 3열
- 추가: Photo Counter(사진 장수, 크기 유지) · Weather Now · Cook Card · Cook Row · Chat Bubble — 화면에 직접 그렸던 프레임을 컴포넌트로 교체(6 · 6 · 5 · 3곳)
- 삭제: Photo Pager(미사용)

**데이터**
- Supabase 마이그레이션 `20261029010000_save_collections.sql`: collections · collection_items(7.8 · 7.8b · 6.2), RLS 본인만
- Supabase 마이그레이션 `20261029000000_follows_and_messages.sql`: follows · message_threads · messages, RLS, `start_thread()`, 차단 시 팔로우 해제·대화 숨김

**화면 · 이전 묶음**
- **TabBar + CreateFAB 한 묶음**: FAB을 TabBar 컴포넌트 안으로(화면에 따로 있던 FAB 15개 삭제). Collapsed = pill 170×42 + FAB 42(CreateFAB `State=Collapsed` 추가), 같은 smart-animate 모션. 탭 순서를 Home · Community · Timer · Profile로 맞춤(Timer 화면에서 순서·FAB 빠짐 수정). 모든 화면 탭·FAB 연결 다시 지정
- 추가: **8.3c Set timer**(8.3a Add timer / 타이머 알약 → 바텀 시트: 분·초 휠, Quick pick 칩, No timer / Set 2:00 timer)
- IconButton `State=Pressed` 추가(하트 → `heart-filled` 면, fg/destructive) 8개 variant
- Profile Header "acorns received" 아이콘 → **컬러 도토리**(4.8 · 6.x)
- Community를 섹션 3개로: **03 Community · Nearby** · **04 Community · Global** · **04b Community · Following**(4.5 · 4.8 이동). 4.1 → 4.1 Community · Global
- 추가: 3.4 Search · Typing · 3.5 Search results · 3.6 Nearby · Within 1 km · 4.5b Following is empty · 4.9 Suggested cooks · 4.10 Following · 12 · 4.11 Message · Aoi. 연결 없던 버튼 연결(검색바 · 지역 칩 · 나라 칩 · 태그 칩 · Following 헤더 · See all · Cook card · Message)
- 추가: **2.8 Notifications** · 2.8b 빈 상태 + **Notification Row** 컴포넌트. `bell` 17곳 → 2.8
- 라인 도토리(`icon/acorn`) 115곳 점검: 크기별 선 두께·색 일치, 11px 1곳 1.3 → 1.4 수정
- **탭바 5 → 4개**(Home · Community · Timer · Profile). Glass 바를 왼쪽 292 폭으로 줄이고 **CreateFAB을 같은 줄 오른쪽 끝**에 배치(17개 화면). Collapsed pill 214 → 170. TabBar `Active=Discover` variant 삭제
- **Discover → Community의 Nearby 탭**: 4.1 · 4.5 탭 Global · **Nearby** · Following. 3.1–3.3을 Community · Nearby로 바꿈(상단 = 4.1과 같은 TopBar · 탭, 안쪽 For You/Nearby/Latest 탭 삭제). **현재 위치 날씨 Weather now 줄을 TopBar 아래 고정** + 홈과 같은 Mood wash(3.2는 대구 눈). 문서 03-discover → 03-nearby
- 홈 Weather Card에 **Picks head + Refresh("New picks")**: 누를 때마다 같은 날씨·기온·무드의 다른 요리로 네 슬롯 교체
- 추가: **Mood Prompt** 컴포넌트(Empty/Typed, 48 pill) — 홈 Weather card 아래 한 줄 기분 입력, 보내면 Today’s pick을 날씨·기온 + 기분에 맞게 다시 고름(2.1–2.3)
- 홈 피드 **해시태그 삭제**: Feed Post의 Tags 줄·속성 제거(2.x · 4.5 · 7.1 · 7.1b · 8.4)
- 8.3 · 8.5 · 8.5b Mood 끝에 **"+ Add your own"** 칩 → 새 화면 **8.3b Add your mood**(딤 + 가운데 팝업, 20자 입력, Cancel / Add mood). 데이터 `mood: 'custom'` + `customMood`
- 추가: **Calorie Field** 컴포넌트(Filled/Empty/Focus) — 입력칸 높이 56 → **48**(Comment Composer와 같음), pill, `flame` + 단위 kcal. 8.3 · 8.5 · 8.5b의 일반 Input 교체
- **09 Settings 10 → 8화면**: 9.6 Food & display 삭제(Appearance · Temperature는 9.1 선택 시트, 언어는 OS, 식단·측정 단위 없음), 9.8 Blocked accounts를 9.5 안으로 합치고 삭제, 9.5 → Privacy & location(공개 범위 Everyone/Only me, Personalization · App permissions 삭제), 9.1 Home city · 9.2 Home city 삭제, 9.7 → Choose city(위치 꺼짐 2.5 전용), 9.3 Security · 9.4 일부 알림 · 9.9 Help center/Report/Rate · 9.10 탈퇴 사유 삭제
- 게시물 상세를 **7.1 Post detail 하나로 통일**. 7.1의 사진·시트 디자인에 피드 게시물 구성(같은 사진·Counter·Weather Tag·Acorn Tag 위치, Feed Post 헤더·액션·캡션·태그·시간)을 합치고, 재료·단계·댓글·근처·작성자의 다른 요리를 한 스크롤에 담음
- 7.2 Recipe & comments, 7.6 Post detail 삭제 → 모든 연결을 7.1로(5.2 Back to recipe 포함)
- 댓글은 7.3 시트에서만: 7.1·7.1b의 Comments 섹션 삭제, Feed Post의 “View all N comments” 줄 삭제(댓글 수는 아이콘 옆 숫자). 7.3 제목 Comments · 18, 딤 탭 → 뒤로
- 아바타 사진 채움: 이니셜만 보이던 아바타 36곳에 사람별 사진 적용(가상 인물 11명 Figma AI 생성 + 내 사진). 사람과 무관하게 "J"이던 이니셜 수정, 4.8 Aoi 헤더에 잘못 들어간 내 사진 교체
- Feed Post의 시간 줄(“40 minutes ago”) 삭제 — 헤더 Meta(“Mapo, Seoul · 40m”)와 중복
- 2.1b Home · Scrolled 삭제 — 접힘 동작은 TabBar `State=Collapsed` variant + §3.1 규칙으로 충분, 02 Home 섹션 정렬
- Acorn Tag에 라인 도토리 추가: `State=Default`(안 먹음, 라인) / `State=Eaten`(먹음, 컬러). 사진 위 태그는 모두 Default, 7.1b만 Eaten. Eaten 도토리 = 직접 추가하신 `icon/acorn-color`(이름 오타 acon → acorn 수정), Acorn Button Eaten도 같은 아이콘
- 추가: **Comments Sheet** · **Comment Composer** 컴포넌트(7.3 적용). 입력칸은 Search Field와 같은 높이 48·규격, 흰색 톤(bg/subtle + border/default)
- 아이콘 추가: `heart-filled`(좋아요 누른 상태)
- 추가: **Action Count** 컴포넌트(Like · Liked · Comment, 아이콘+숫자). Feed Post 16곳 교체, 숫자·댓글 연결 유지
- 7.1 · 7.1b 태그 칩을 8.2 선택값 그대로(Rainy · Cool · Cozy · Dinner) 아이콘 칩으로 교체(이전 Cozy · Stew · Rainy day 글자 칩). 태그 = 아이콘 칩, 필터 = 글자 칩 규칙 추가
- 7.1 · 7.1b 사진 위 Weather Tag 아이콘이 검정으로 풀려 있던 것을 fg/on-photo로 수정
- 7.1 · 7.1b 조리 시간·칼로리·인분: 상단 카드 3개 → Steps 아래 3열 목록(Details, 보조 정보로 낮춤)
- 8.3 Calories → 화면 안 **숫자 입력**(총 칼로리만, "A rough estimate — it may not be exact."), Visibility → 화면 안 **Sharing 스위치 3개**(Share publicly · Show my neighborhood · Allow comments). 8.3c · 8.3e 삭제. 7.1 · 7.1b · 8.4 Details = "≈ 420 kcal" + 추정 안내 한 줄. 8.5 · 8.5b를 새 8.3 form으로 다시 맞춤. 8.3d는 검토 후 유지(위치 없는 사진·권한 없음·다른 장소)
- 8.3 · 8.5 Calories를 별도 박스로 분리(Recipe 묶음 안)
- 8.3a 재료를 **2열 표**로 다시 디자인: INGREDIENT · AMOUNT 머리줄, 줄 48, 표 맨 아래 인라인 추가 줄(이름 · 양 입력칸 + check)
- 8.3b 단계 추가 흐름: New step 카드(입력 · Timer/Photo/Tip · Cancel / **Add step**), 닫힌 상태 "+ Add step", Done 전 작성 중 단계 확인. Recipe Step 속성 정리(Text 1/2/3 → Number · Text, 12곳 값 유지)
- 8.3 · 8.5 버튼 "Share to ongdalsaem" → **"Confirm"**. 8.4 Shared(공유 완료) → **8.4 Preview**: 7.1과 같은 레이아웃에 내가 쓴 내용을 실제 게시물처럼 표시, 하단 "Share to ongdalsaem" → 2.1. Photo Pager는 미사용으로 보관
- 8.3 · 8.5 필수 항목 = Dish name · Meal · Mood("· required"), 재료 · 조리 단계 · 칼로리 = "Recipe · optional" 묶음
- 8.3 Mood 선택지 5 → 10개(Nostalgic · Celebrating · Lazy · Together · Hearty 추가), Visibility를 요리 정보 박스와 분리한 별도 박스로(8.3 · 8.5)
- 8.3a–8.3c 점검: 재료 줄을 감싼 칸이 100px 고정이던 것을 내용 맞춤(8.3a 1212 → 844), 칩 묶음 100px 고정 → 내용 맞춤(8.3a · 8.3b · 8.3c)
- **공유 흐름 3 → 2단계**: 8.2 Weather & mood를 8.3 Details에 합침. 날씨·기온·지역은 사진(EXIF) 기준 자동(Auto context 카드, 탭 → 8.3d에서 장소만 수정), Meal은 촬영 시각으로 미리 선택, Mood는 선택 사항. 8.3 Region 행 삭제, "지역 숨기기"는 8.3e Visibility로 이동, 8.3d → Edit place. Step Progress 2칸, 8.5도 같은 구성. 8.2 삭제
- 추가: **Ingredients List** 컴포넌트(7.1 · 7.1b). 재료 줄 간격 촘촘하게: 줄 사이 10 → 0, Ingredient Row 높이 43 → 39 → 재료 6개 345 → 269px
- City Row 속성 정리: 예시 값 이름(Busan · Bushehr · Text 1 …)으로 variant마다 달랐던 속성을 `City` · `Country` · `Temp` 공통 3개로 통일(7줄 값 유지). 8.3d 날씨 아이콘 `sun` → `cloud-rain`(서울 비 12°와 일치)
- 8.4 Shared: 세로 스크롤 사진 → **가로 스와이프 슬라이드**(`Photo Pager` 컴포넌트, Page 1–4, 드래그 → 다음 장 Smart Animate). 세로 점 표시 → 사진 아래 가로 점 4개, 태그를 4장 모두에 표시, 화면 844로 복귀
- 추가: **7.1b State · Acorn given**(도토리 버튼 Eaten + Toast · Undo)
- **8.3a Ingredients + 8.3b Recipe steps → 8.3a Recipe 한 화면**(세로 스크롤: 재료 표 → 단계 표, CTA "Done · 6 ingredients · 3 steps", 1237). 8.3 · 8.5 · 8.5b 두 줄 → "Ingredients & steps · 6 · 3 steps" 한 줄. 8.3b 삭제
- 8.3b 단계를 **2열 표**로 다시 디자인(8.3a와 같은 규격): # · STEP 머리줄, 단계 줄(드래그 · 번호 · 본문 · ×), 타이머는 본문 아래 "15:00" 알약, 표 맨 아래 인라인 추가 줄(번호 4 · 입력칸 · Add timer · check). New step 카드 · Photo/Tip 칩 · Cancel/Add step 버튼 · 밀어서 삭제 삭제 (1009 → 844)
- 8.3a "SUGGESTED FROM YOUR PHOTOS" 칩 삭제 → 이름 칸 자동완성(명세만)
- 8.3 · 8.5 · 8.5b Sharing의 "Show my neighborhood" 스위치 삭제 → 위치 표시 범위는 9.5 Shared precision을 따름. 데이터 `hideRegion` → `regionPrecision`
- 스크롤 화면 30개(7.1 · 7.1b 포함) 프레임을 내용 전체 길이로 늘려 캔버스에서 잘리던 내용이 모두 보이게 함. 하단 고정 요소는 맨 아래 + Bottom 고정, 고정 설정이 빠졌던 11개 화면(2.7 · 4.8 · 5.2 · 6.1 · 6.3 · 8.1 · 9.1 · 9.4 · 9.5 · 9.9 · 9.10) 보완

**아이콘 · 코드**
- `acorn` 아이콘의 숨은 레이어 2개 삭제
- 코드 주석의 옛 문서 참조를 새 docs 경로로 교체(supabase 마이그레이션 파일은 적용 기록이라 그대로)

## v1.1 — 2026-10-28

**화면**
- 추가: 00 Launch(1.1 Splash · **1.1b Welcome letter**), 4.3 Countries · 4.4 #Comfort · 4.5 Following · 4.6 Country · 4.7 #Vegan · 4.8 Cook profile, **7.6 Post detail**, 8.3a–8.3e 작성 화면, **8.5b Photo options**, 09 Settings(9.1–9.10, 출시 요건 반영)
- 1.5 Profile setup: 입력은 Display name 1개, username은 자동 생성(9.2에서 30일 1회 변경)
- 4.1 Country Card → 7.6 Post detail. 4.8 Follow · Message 버튼을 Dishes/Diary 탭 위로
- 8.5 실패 썸네일 → 8.5b 시트(재시도 · 교체 · 삭제 · 취소), 배너 → 8.3
- 8.4 Shared 사진을 피드와 같은 390×440으로

**컴포넌트**
- 추가: Auth Button(Apple/Google, 브랜드 규정), Weather Tag · Acorn Tag(모든 요리 사진 좌하단·우하단)
- Profile Header `Show actions`, TopBar `Show action`(기능 없는 `more` 숨김, 제목 가운데 유지)
- Story · Food · Country · Pick Card 정리, Weather Card 끼니 슬롯 같은 폭, Glyph·미사용 카드 제거
- Avatar·Button·IconButton·Chip·Tab을 variant 크기로만 사용, 배율(scale) 인스턴스 제거

**토큰**
- 컬러 확장(상태 · 사진 위 · 오버레이 · 유리 · 고정 + sunset/green/amber/red/alpha 프리미티브), 직접 입력 색 전부 토큰 연결, 미사용 색 삭제
- 그라데이션 정지점 = sunset 변수, 날씨 무드 `Mood/<key>` ×18, 효과 스타일 12개(Elevation · Blur · Surface)
- 간격 `space/10` · `space/14` 추가, 토큰 외 간격·라운드 정리

**아이콘**
- 새 `acorn` 아이콘으로 전체 교체(Acorn Button · Toast · Profile Header 등 20곳)
- 크기별 선 두께(22–24 → 1.6 · 17–21 → 1.5 · ≤16 → 1.4)를 전체 689개에 적용
- 사진 위 아이콘 = `fg/on-photo`, 어두운 면 = `fg/inverse`, 한 아이콘 안 색 혼용 제거

## v1.0 — 2026-10-28 (기준선)

최초 디자인. 화면 38개(8개 섹션), 컴포넌트·토큰·텍스트 스타일·프로토타입 전체. 홈 무한 스크롤 피드(Feed Post), 프로필 Profile Header · Dish Tile, 단일 CreateFAB.

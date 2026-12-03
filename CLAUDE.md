# ongdalsaem — 개발 원칙

## 기준
- **디자인은 Figma가 최종 기준**: [ONGDALSAEM-1.0 — Design-System · UI](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI)(file key `GL8f8wHgzzK4GDUffY4NPW`). 화면은 이 디자인 그대로 구현하고, 문서와 Figma가 다르면 Figma를 따른다. `99 Removed in v1` 섹션은 만들지 않는다.
- 기능·이동·데이터의 기준 문서는 `docs/`다. 시작점은 [docs/README.md](docs/README.md).
- 토큰 [01-foundations](docs/01-foundations.md) · 컴포넌트 [02-components](docs/02-components.md) · 이동 [03-ia-and-flows](docs/03-ia-and-flows.md) · 화면 [04-screens/](docs/04-screens/) · 동작 [05-behavior](docs/05-behavior.md) · 데이터 [06-data-model](docs/06-data-model.md)

## 앱 정보
- 이름: 소문자 **ongdalsaem** · 번들 ID / 패키지: **`app.ongdalsaem`** · scheme `ongdalsaem://` · App Group(위젯) `group.app.ongdalsaem`
- 언어: v1 출시 = en · ko. 번역 파일은 9개(en · ko · es · pt-BR · id · ja · th · vi · zh-TW)가 있고 나머지 7개는 나중에 연다. 한국 사용자 광고 표기 "(광고)".

## 개발 원칙
1. 새 기능·화면은 docs에 정의된 것만 만든다. 없으면 먼저 확인받는다.
2. **문서는 실제 화면 · 동작을 따른다.** 작업 결과가 `docs/`와 달라지면 같은 작업에서 해당 문서를 실제 구현대로 고치고, `docs/CHANGELOG.md` 맨 위 항목에 바뀐 점을 남긴다. 작업 끝에 어느 문서의 어느 부분을 고쳤는지 알려준다. (README는 요청할 때만 고친다.)
3. 색·글꼴·간격·라운드는 `src/theme` 토큰만 쓴다(HEX 하드코딩 금지, 보라 계열 금지). 글자는 `src/components/Text`만 쓴다.
4. 컴포넌트 크기는 디자인의 변형 크기 그대로(임의로 늘리거나 줄이지 않음). 아이콘 선 두께 = `iconStroke(size)`.
5. 지금 필요 없는 미래 기능을 위해 구조를 미리 복잡하게 만들지 않는다.
6. DB = Supabase. 실제 스키마는 `supabase/migrations/`가 기준(이미 원격 DB에 적용됨 — 적용된 파일은 고치지 않고 새 파일을 추가한다). 스키마를 바꾸면 docs/06-data-model.md도 같이 고친다(2번 규칙).
7. `_reference/`는 예전 앱(옛 이름)의 서비스 코드 — 로직을 옮겨 올 때만 참고하고, 옮긴 뒤에는 지운다.
8. **화면 문구는 i18n 키만 쓰고, 문구를 추가·수정할 때는 출시 언어 en · ko만 같은 작업에서 함께 반영한다**(`src/i18n/en.json` · `ko.json`, 출시 언어 = `src/i18n/index.ts` `LAUNCHED_LANGUAGES`). 나머지 7개 언어(es · pt-BR · id · ja · th · vi · zh-TW)는 고치지 않는다 — 빠진 키는 en 문구로 보이고, 그 언어를 출시할 때 한꺼번에 맞춘다. `i18n-src/build.py`는 지금 txt가 JSON보다 뒤처져 있어 돌리면 번역이 지워지니 쓰지 않는다. ja · zh-TW · id · th · vi에는 `_one` 키가 없는 것이 정상이다.
9. **키 · 비밀번호 · 토큰은 절대 코드, 설정 파일, 커밋, 채팅에 붙여넣지 않는다.** 비밀 값은 `.env`(커밋 안 함)에만 두고, 새 값이 필요하면 `.env.example`에 이름만 추가한다.
10. **작업이 끝나면 `npx tsc --noEmit`(= `npm run typecheck`)으로 확인**하고, 오류가 있으면 고친 뒤 결과를 그대로 알린다.
11. **작업 보고는 짧게** — 바뀐 값, 확인이 필요한 것, 고친 문서 위치, 타입 검사 결과만 한 줄씩 적는다.

## 보안
1. **권한은 서버에서 지킨다.** 앱 코드는 누구나 뜯어볼 수 있으니 "본인만 · 차단 · 공개 범위" 같은 규칙은 RLS · DB 트리거 · Edge Function에 두고, 앱 쪽 확인은 화면 표시용으로만 쓴다.
2. **새 테이블은 같은 마이그레이션에서 `enable row level security` + 정책을 만든다.** 정책 없이 두면 서버(service role) 전용이라는 뜻이니 그 의도를 주석으로 남긴다. `using (true)`는 정말 모두에게 공개할 데이터에만 쓰고, 공개해도 되는 열만 `grant select (열…)`로 연다.
3. **`security definer` 함수는 `set search_path = public`을 붙이고, 사용자 id는 인자로 받지 않고 `auth.uid()`를 쓴다.** `public · anon`에서 실행 권한을 빼고 필요한 역할에만 `grant execute`한다.
4. **Edge Function은 맨 앞에서 로그인 확인(`callerId`) → 사용량 제한(`takeQuotas`) → 입력 검사(`inRange` 등) 순서로 막는다.** service role 키는 함수 안에서만 쓰고 앱에 넣지 않는다. 오류 응답에 내부 메시지 · 스택 · 키를 담지 않는다.
5. **사용자 입력(글 · 사진 URL · 숫자)은 서버에서 길이 · 형식 · 범위를 검사한다.** 사진 URL은 본인 Storage 폴더만 허용한다(`is_own_storage_url`).
6. **다른 사람에게 정확한 좌표를 주지 않는다.** 공개되는 위치는 동네 · 도시 · geohash6까지이고, 좌표를 서버로 보내는 새 기능은 `location_access_log`에 기록하고 docs/06-data-model.md와 개인정보처리방침 · 위치 약관을 함께 고친다.
7. **새 라이브러리는 꼭 필요할 때만, 많이 쓰이고 관리되는 것으로 추가한다.** 비밀 값 · 토큰 · 개인정보를 로그(console · Sentry)에 남기지 않는다.
8. **DB 권한 · 함수 · 인증을 바꾼 작업 끝에는 무엇을 누구에게 열었는지 보고에 한 줄로 적고**, 사용자에게 Supabase › Advisors › Security Advisor 확인을 요청한다.

## 플랫폼
React Native(Expo SDK 58, expo-router), iOS 우선 + Android. 소셜 로그인(Apple · Google)과 위젯 때문에 **Dev Build**(expo-dev-client)로 실행한다 — Expo Go 아님.

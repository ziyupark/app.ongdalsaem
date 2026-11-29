# Screens 01 · Sign in & setup

> 블록 순서 = DOM 순서. 공통 골격·컴포넌트는 [02-components](../02-components.md), 이동 전체 표는 [03-ia-and-flows](../03-ia-and-flows.md). 색인 → [README](../README.md)

## 01 Sign in & setup — [섹션 59:2359](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=59-2359)

1.2 Sign in(Welcome) · 1.3 Name & photo · 1.3b Taste · 1.3c Diet & allergies · 1.5 Daily pick time (이 순서, 1.4 Location은 삭제 — 위치는 1.2에서만 묻는다). 로그인은 **Apple · Google만**(이메일 로그인 1.2b · 1.3 · 1.4 · 1.4b는 [99-removed-in-v1](99-removed-in-v1.md)).

**공통 규칙(01 전 화면)**: TopBar가 있는 화면의 제목은 Display/L, 시작 위치 y 118(단계 표시 Overline은 없다). 가운데 정렬 블록(아바타 · 오브 · 도시 · 하단 링크)은 패딩이 아니라 정렬(center)로 맞춘다.

**버튼 위치 규칙(01 전 화면 공통)**: 주 버튼(검정 Primary L, 56)은 항상 **화면 아래 y 744–800**에 고정한다(Home Indicator 위 10). 보조 버튼이 있으면 그 위에 쌓는다(1.2 Apple 698–744 · Google 754–800, gap 10). 레이어 = `Block · Button (fixed)`(absolute, 고정 요소 — 스크롤·키보드와 관계없이 같은 자리). 키보드가 올라오면 버튼은 키보드 바로 위로 함께 올라간다(구현).

**흐름 원칙**: 신규 = 1.2(Apple/Google, @username 자동 생성) → 1.3(건너뛰기 가능) → 1.3b(건너뛰기 가능) → 1.3c(건너뛰기 가능) → 1.5(건너뛰기 가능) → 2.1. 단계 표시(STEP n OF n)는 없다. 기존 사용자 = 1.2 → 2.1.

**배경(1.3 · 1.3b · 1.3c · 1.5)** = 1.2와 같은 **지금 날씨 무드**(LaunchBackdrop: 하늘 · 모션 · 흰 글로, 공유 날씨 읽기 useHere — 모르면 맑음). 1.3만 아래 풍경(1.2와 같은 Rectangle 22)이 있다.

### 1.2 Sign in (Welcome) — [1207:10884](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1207-10884)
- 앱을 처음 열었을 때 보는 **보편적인 시작 화면**: 위 날씨 헤더(지금 내 위치 날씨, 가운데 정렬), 지금 날씨 3D, 아래 로그인 버튼 2개(Apple · Google). 이메일 · 비밀번호 입력은 없다. **하늘 · 모션 · 3D 아이콘은 지금 날씨를 따른다.**
- 레이아웃(자유 배치, 스크롤 없음):
  0. 프레임 배경 = bg/default(크림) → **아래 풍경**(Rectangle 22: 1.1과 같은 `assets/launch/splash-landscape.png`, 390×650 상자 y 194–844 안에서 188.64 % × 67.27 %, 위치 0.01 % / **43.2 %** — 1.1보다 아래로 잘림, 날씨와 관계없이 같음. 이미지 위 끝 120은 흰색 → 투명 페이드(844에서는 글로 아래라 안 보임, 더 긴 화면에서 끝선이 드러나지 않게)) → LaunchBackdrop: **하늘 390×420** = 맑음은 `photo:welcome`(1.1과 같은 Mood/clear 하늘), 그 밖의 날씨는 그 무드의 `Mood/<key>`(100 %, 1200ms 페이드) + **Weather Mood 모션**([§2.4](../01-foundations.md) — 비 · 눈 · 구름 · 해 빛 번짐 등, 낮/밤, **입자 수는 탭 화면의 3배**) + Scrim top 0–120 + 흰 글로 2개(1.1과 같음)
  1. StatusBar(Tone=Dark)
  2. **weather header**(y 54, 좌우 20): Logo(Compact) 줄(높이 40, 가운데) → **118** → 가운데 블록: Overline fg/default 대문자 두 줄 **"TUE, OCT 27, 2026"**(날짜 = 앱 언어 형식 요일 · 월 · 일 · 연도) → 8 → **"MAPO, SEOUL"**(구 · 도시, 모르는 동안 자리만 유지) → 7 → **Weather card · small**(배경 없음, padding 12 16, radius 24, 가운데): 기온 **Numeric/XL "32°"**(padding 1 8 4) → 4 → [Title/M 상태 "Clear" → 6 → Body/S fg/muted "H 14° · L 9°" / (2) "until 9 PM"(바뀔 시각을 알 때만)] — 홈 Weather Card Now 줄과 같은 문구. 블록 y 212–350.
  3. **Weather 3D**(지금 날씨의 3D 아이콘, 모르면 `clear`) **156**, 가운데, 카드 아래 끝보다 4 위에서 시작(y 346–502, 버튼 위 42). 작은 화면(iPhone SE)은 먼저 로고 아래 118이 12까지 줄고, 그래도 모자라면 3D가 줄어든다.
  4. [고정] Block · Button(y 544–668, Home Indicator 위 142, gap 10): **Auth Button(Apple)** "Continue with Apple" → **Auth Button(Google)** "Continue with Google" → Caption 가운데 "By continuing, you agree to our **Terms** and **Privacy Policy**."(두 단어 Caption Strong fg/secondary, 탭 → 9.8c 문서 시트) → Caption fg/muted 가운데 **"Weather & air quality data: OpenWeather"**(`signIn.dataSource`, 데이터 출처 표기 — Home 대기질 카드에는 출처를 두지 않음). 이메일 버튼은 없다.
  5. [A] Home Indicator
- **지금 내 위치 날씨(로그인 전)**: 화면이 열리면 위치 권한을 묻는다(시스템 창, 이미 정했으면 묻지 않음). 허용 → 기기 좌표(소수 2자리로 반올림해 전송)로 장소 이름 · 지금 날씨 · 오늘 최고/최저 · 바뀔 시각을 읽어 Overline 장소, 기온 카드, 하늘 · 모션, 3D 아이콘에 보여 준다. 읽는 중 · 읽기 실패 → Overline은 날짜만, 기온 카드 자리는 비워 둠(자리 유지), 하늘 · 모션 · 3D = 맑음. **권한 거부 · 위치 서비스 꺼짐** → 같은 상태에 기온 카드 자리 가운데 **Button Outline M `navigation` "Turn on location"**(`ask.turnOn`, 175×46, 카드 자리 가운데) → 탭하면 iOS 설정(앱 위치 권한)으로 이동, 앱으로 돌아오면 다시 읽는다. → **1.2b State · Location off** [1271:10687](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1271-10687) 앱이 백그라운드면 모션 정지, Reduce Motion이면 정지 한 장. 로그인 전 날씨는 `weather` 함수가 **좌표로 읽는 current · forecast만**, IP당 시간 30회까지 허용한다(도시 검색 · 도시 이름 조회는 로그인 필요). 이 읽기는 저장하지 않으며, 로그인 후에는 공유 읽기(useHere)가 다시 읽는다.
- 이동: Apple/Google → **1.3b**(첫 로그인, @username 자동 생성) 또는 2.1(기존 계정).
- Apple·Google 버튼은 각 사 브랜드 규정(로고·문구·크기)을 따른다([07-assets-licenses](../07-assets-licenses.md)). Apple 버튼 외곽선 = 검정 1px(Auth Button 컴포넌트 값, HIG White with outline).
- 로그인 처리(Supabase Auth): **Apple** = iOS 기본 Apple 로그인 시트 → identity token + nonce로 세션 생성(Android는 웹 로그인). Apple이 처음 한 번만 주는 이름은 계정 메타데이터에 저장해 @username 자동 생성에 쓴다. **Google** = Supabase OAuth를 앱 안 인증 창으로 열고 `ongdalsaem://auth-callback`으로 돌아와 코드 교환(PKCE).
- 요청 중에는 누른 버튼이 흐려지고 두 버튼 모두 비활성. 실패하면 Caption 자리(버튼 아래)에 fg/destructive "Sign-in is napping — tap to try again."

### 1.3 Name & photo — [1350:21020](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1350-21020)
- 첫 로그인 때 **@username을 자동으로 만든다**: Apple/Google에서 받은 이름(없으면 `cook`)을 소문자 로마자로 바꾸고(한글은 로마자 변환) 허용 문자 `a–z 0–9 . _`만 남긴 뒤 `_` + 4자리 숫자(예: Jiyu → `jiyu_4821`). 중복이면 숫자를 다시 뽑는다. 3–20자. 이 화면에서 원하는 이름(= username)과 프로필 사진을 정할 수 있다.
- 앱 어디서나 이름 = username, **@는 어디에도 붙이지 않는다**(댓글 · 질문 답변 · 게시물 · 질문 카드 · 프로필 카드 · 설정 · 차단 목록). 나중에 바꾸기는 9.2(14일에 한 번).
- 블록: 날씨 무드 하늘 + 풍경 → StatusBar → TopBar(Inline, 가운데 Logo · Compact, 오른쪽 Button Ghost S **"Skip"**) → y 214 가운데 세로(gap 8): **아바타 96**(Avatar 74 at 6, 7 — 빈 상태 bg/emphasis + 흰 `plus` 24, 1.2 흰 테두리 · 카메라 배지 32 at 58, 58, bg/primary, radius lg, 2px bg/default 테두리, 탭 = 사진 고르기 1:1) → **[pt 12 · Display/L "Hello," → 22 → 이름 칸]** → 16 → Body/M fg/secondary 가운데 **"You can change this name / every two weeks in Settings."** · [고정] Button Primary L **"Continue"**(좌우 20, 아래 = max(안전 영역, 24) + 10, 키보드가 열리면 그 위). 풍경 = 390×650 박스(아래 붙음) 안 이미지 254.2 % × 90.65 % at −15.53 % / 9.38 %, 박스 y 76부터 150 높이 Fade(투명 → bg/default)
  - 이름 칸 = 흰 20 % + 1px 흰 테두리, radius full, 높이 65, 좌우 24, **글로 = 지금 날씨 하늘의 가운데 색**(blur 21.2). 글자 Display/L, 자리표시 **"Your Nickname"** fg/disabled 85 %. 칸 너비는 글자에 맞춰 늘어난다(최대 화면 − 40). 소문자 · 공백 없음. **화면이 열리면 이 칸에 바로 포커스**(키보드 열림 · 커서 border/focus 색으로 깜빡임).
  - 오류(형식 · 이미 쓰는 이름 · 금지어 · 저장 실패)는 칸 테두리 fg/destructive + 안내 줄 자리에 fg/destructive 문구(`settings.handleFormat` · `handleTaken` · `moderation.objectionable` · `saveFailed`).
- **Continue는 이름을 1자 이상 적어야 켜진다**(공백은 칸에서 바로 빠짐, 비어 있으면 꺼짐 · 키보드 Next도 동작 안 함).
- 동작: **Continue**(또는 키보드 Next) → 이름을 적었으면 username으로 저장(9.2와 같이 14일 대기가 시작됨) · 사진을 골랐으면 업로드 → 1.3b. **Skip** = 자동 username 유지(고른 사진은 저장) → 1.3b. 뒤로 → BACK.
- 온보딩을 마친 기준 = username이 있는지(자동 생성으로 이미 있음 — 1.3에 다시 오지 않는다).

### 1.3b Taste — [1350:21208](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1350-21208)
- 목적: 좋아하는 한 끼 취향을 골라 Today’s pick 추천에 반영한다. 여러 개 고를 수 있고 건너뛸 수 있다.
- 블록: StatusBar → TopBar(Inline, 오른쪽 Button Ghost S **"Skip"**) → 12 → Display/L **"What kind of meal / do you love?"** + 12 + Body/M fg/secondary "Pick as many as you like. We’ll lean your picks this way." → 24 → **취향 칩**(좌우 20, 줄바꿈, gap 8 — 1.3c와 같은 Chip 6:245: 기본 bg/subtle + 1px border/strong · 선택 bg/inverse + fg/inverse, 아이콘 없음).
  - 태그 13개: 무드 10(cozy · calm · fresh · energized · comforting · nostalgic · celebrating · lazy · together · hearty) + 끼니 3(vegan · seafood · snack). 라벨은 8.2의 태그 이름과 같다.
  - [고정] Button Primary L **"Continue"** — **칩을 1개 이상 골라야 켜진다**(안 고르면 꺼짐). 저장 실패 시 버튼 위 Caption fg/destructive "Didn’t save — tap Continue to retry."
- 저장: 고른 태그 → `profiles.favorite_tags`. 고르지 않고 넘어가려면 Skip(저장 없음).
- 이동: 뒤로 → BACK · Continue / Skip → 1.3c.

### 1.3c Diet & allergies — [1359:10495](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1359-10495)
- 1.3b와 같은 틀(날씨 무드 하늘 · TopBar + Skip · Display/L "Anything you / stay away from?" + Body/M) → 24 → 식단 칩 그룹 · 알레르기 칩 그룹(Overline 라벨 + Chip, gap 8) · Caption 안내(설정 9.x Diet & allergies와 같은 DietForm) → 40 → **동의 박스 2개**(1363:21586, 좌우 20, gap 20 — **알레르기를 1개 이상 골랐을 때만** 보임) → [고정] Continue.
  - 동의 박스 = Body/M Strong fg/secondary "1. Allergy disclaimer" / "2. Consent to use health data" → 4 → [체크박스 18(radius xs, 1.5 border/strong · 체크 = bg/inverse + 흰 `check` 14) + 8 + Body/M fg/secondary 본문](`diet.consent.*`). 박스 전체를 탭하면 체크/해제(VoiceOver 체크박스).
  - **Continue 켜짐**: 알레르기를 안 골랐으면(식단만 · No restriction만 포함) 바로 켜짐 · 알레르기(기본 · 직접 추가)를 1개 이상 고르면 동의 2개를 **둘 다** 체크해야 켜짐. 알레르기를 모두 해제하면 박스가 숨겨지고 체크도 초기화된다. Skip은 항상 켜짐(저장 없음).
  - 저장: 알레르기를 골랐으면 Continue 때 **동의 기록**(`allergy_consent_log` — 시각 · 문구 버전 · 앱 언어)을 먼저 남기고 식단 · 알레르기를 저장한다. 실패하면 버튼 위 "Didn’t save — tap Continue to retry."
- Continue / Skip 때 1.2에서 정한 위치 결과를 저장(권한 있음 → 도시, 없음 → 위치 꺼짐, **여기서는 권한을 묻지 않는다**) → 1.5.

### 1.4 Location — 삭제(별도 화면 없음)
- 위치 권한은 **1.2 Sign in이 열릴 때** 묻는다. 온보딩 식단 단계의 Continue / Skip 때 그 결과를 조용히 저장한다: 권한 있음 → 기기 좌표로 도시를 읽어 `profiles.city · country`, `location_enabled = true` / 권한 없음 · 위치 서비스 꺼짐 → `location_enabled = false`, 1.5 다음 Home이 **2.5** 상태로 열린다(도시 고르기 · 위치 허용).
- 개인정보: 서버에는 **도시/구 단위만** 전송. 좌표는 기기 안에서 도시 이름 · 날씨 조회에만 쓴다.

### 1.5 Daily pick time — [1359:10635](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1359-10635)
- 목적: 매일 Today’s pick 알림을 받을 시간을 정하고 알림 권한을 묻는다.
- 블록: StatusBar → TopBar(Inline, 오른쪽 Button Ghost S **"Skip"**) → Display/L **"When should we send / your daily pick?"** + Body/M fg/secondary "One dish for today’s weather, every day at this time. You can change it in Settings." → 40 → **시간 휠**(좌우 20, 5줄 보임, 줄 높이 46, 30분 간격 48개, 시각 표기는 앱 언어 형식). 가운데 줄 = bg/subtle + 1px border/default radius md 강조, 글자 Title/L fg/default · 나머지 Body/L fg/muted(한 칸 떨어지면 70 %, 그 밖 40 %). 처음 위치 = 저장된 시간(기본 07:30).
  - [고정] Button Primary L `bell` **"Turn on notifications"** — **시간을 골라야 켜진다**: 휠을 손으로 움직이거나 시간 줄을 탭(탭한 줄이 가운데로 옴) · VoiceOver 위/아래 조절. 처음 열렸을 때는 꺼짐.
- 동작: 버튼 → `prefs.pickTimes` = [고른 시간] 저장(시간 추가는 9.4에서, 최대 5개) + Daily pick 알림 켬 → 시스템 알림 권한 요청 → 기기 토큰과 시간을 서버에 저장 → Home. Skip → 저장 없이 Home.
- 이동: 위치 권한이 없으면(1.2에서 거부) Home은 2.5 상태로 연다.
- 휠은 VoiceOver에서 조절 가능한 항목(위·아래로 30분씩).

---

### STATES · 버튼 비활성(Disabled) — 섹션 아래 줄
입력이 준비되기 전에는 주 버튼이 **Disabled**(같은 자리 744–800, 탭해도 반응 없음, 프로토타입 연결 없음). 버튼 바로 위에 Caption(가운데, fg/muted)으로 **무엇이 부족한지** 한 줄 알려 준다. 조건이 채워지면 즉시 Default로 바뀐다(검증은 입력할 때마다, 오류 표시는 칸을 벗어날 때).

| 화면 | 상태 | 버튼이 켜지는 조건 | 안내 문구 |
|---|---|---|---|

- 1.2 · 1.4는 입력이 없어 항상 활성.
- 서버 요청 중(Sign in · Create account · Send reset link · Save and sign in)에는 버튼 안 글자 대신 로딩 점 3개 + 버튼 Disabled(두 번 누름 방지).


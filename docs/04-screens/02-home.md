# Screens 02 · Home

> 블록 순서 = DOM 순서. 공통 골격·컴포넌트는 [02-components](../02-components.md), 이동 전체 표는 [03-ia-and-flows](../03-ia-and-flows.md). 색인 → [README](../README.md)

## 02 Home — [섹션 59:2361](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=59-2361)

### 홈 공통 레이아웃 (2.1 / 2.2 / 2.3 / 2.6)
1. [A] **Mood wash** — 현재 날씨 무드([§2.4](../01-foundations.md) · 시간대 §2.4b) 그라데이션 85 % + **날씨 모션**(WeatherMoodLayer), 높이 **880**(네 탭 · 푸시 화면의 자체 wash 모두 — 위 420은 그대로이고 아래로 바탕색까지 이어지는 페이드만 길게, Air quality card · 첫 카드까지 색이 닿아 유리 면에 비친다. 모션은 640 그대로)(모션만 640 — Weather card 위까지 입자가 내려오고 아래에서 사라짐). 스크롤하면 내용과 함께 올라가며 사라진다. 앱 전체에 **하나뿐인 전역 배경**(WeatherBackdrop)이라 **Home · Community · Timer · Profile 네 탭이 같은 wash**를 쓰고, 탭을 옮겨도 모션이 끊기지 않는다([02-components §3.1b](../02-components.md)).
2. StatusBar(글자색은 wash 밝기에 맞춤).
3. **ScreenHeader**(네 탭 공통 · Figma 컴포넌트 **weather header** [1238:15501](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1238-15501) — 로고 · 날짜 · 제목은 **모든 탭에서 같은 위치 · 같은 모양**이라 탭을 바꿔도 움직이지 않는다. 좌우 20; 제목 아래: 홈 · 프로필 **20** → Weather card(두 화면 모두 y 212 — 2.1 · 6.1, 탭을 바꿔도 카드 자리가 같다) · Community · Timer 12 → 탭 · 타이머):
   - 헤더 행(높이 40): 좌 Logo(Compact) "ongdalsaem"(길게 누르면 개발용 메뉴), 우 IconButton(Soft, M) `bell`(알림 → **2.8**, 안 읽은 알림이 있으면 6px 점). *Map 버튼 없음.*
   - **22** → **날짜·위치 오버라인**: "Tue, Oct 27 · Mapo, Seoul"(제목과 같은 왼쪽 선).
   - **13** → **대제목** Display/XL 두 톤: "Rainy evening"(날씨 단어 강조 + 시간대는 fg/disabled 톤) — 날씨 무드 + 시간대(morning/afternoon/evening/night) 조합. 시간대 · 날짜는 **날씨 장소의 시계**(OpenWeather `timezone`, 없으면 기기 시계)로 5–12 morning · 12–17 afternoon · 17–21 evening · 그 외 night이고, 분이 바뀔 때마다 다시 계산한다(배경 낮 · 노을 · 밤과 같은 장소 기준). 한 줄, 넘치면 글자 크기를 줄여 맞춘다.
   - **대제목 줄 오른쪽 끝 = 검색 버튼**(ScreenHeader 공통 — Home · Community · Timer · 위치 꺼짐 상태 모두 같은 자리. 프로필(내 · 다른 요리사)에는 버튼 없이 빈 40 자리만 남겨 제목이 같은 폭 · 같은 자리): 40 원, **흰색 glass**(static/white 60 % + 블러 20, 링 border/default — 프로필 도토리 칩과 같은 면) + `search` 20 static/ink(다크 모드에서도 같은 모양). 가운데가 위 `bell`과 같은 세로선. 세로는 제목 글자 가운데(대문자 높이 중간과 x-height 중간의 사이 — 제목 상자 가운데보다 3 아래, 위 여백 6)에 맞춘다. 누르면 **2.9 Search**. 제목은 남은 폭에 맞춰 줄어든다.
   - 글자색은 **배경 밝기에 따라** 정한다(theme/washInk, wash 30 % 높이의 대비): 낮 · 노을 = fg/default, **밤 배경(그리고 비 · 흐림 노을처럼 어두운 배경)** = 흰색 계열 fg/on-photo. 제목 둘째 단어(시간대)는 **반투명 유리** — 글자 안으로 뒤 wash가 흐리게 비치고(블러 24, 밤은 어두운 블러), 틴트 = wash 잉크의 disabled 단계(fg/disabled, 그 색이 묻히는 배경에서는 fg/muted 등 한 단계 진하게 · 밤은 fg/on-photo-tertiary) 75 %. 로고 · 뒤로 버튼도 wash 밝기에 맞춘 잉크. 상태 바 글자도 같은 규칙.
4. **Weather card**([136:4716](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=136-4716) — `CardGlass`(glass/surface 틴트 + 위쪽 흰 빛, [01-foundations](../01-foundations.md) Surface/Liquid glass card), 1px glass/stroke-strong 테두리, Elevation/3, radius 2xl 32, 350×308, padding 위 18 · 좌우 20 · 아래 14, gap 14, 가운데 정렬 — **리퀴드 글래스**: 효과 스타일 Surface/Liquid glass card, 코드 `GlassSurface`; 끼니 슬롯의 움직이는 강조(slot fill [136:4513](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=136-4513)) = bg/subtle 100 % + Surface/Liquid glass slot):
   - 큰 기온 XXL 80 "12°"(padding 위 0 · 좌우 8 · 아래 2) → 4 → 상태 Title/M "Light rain"(3D 아이콘과 같은 말 — 운량 · 어는 비 등, [§2.4](../01-foundations.md) Weather Card 상태 문구. 한 줄, 자리보다 길면 잘리지 않고 **왼쪽으로 흐른다** — 32 pt/s, 바퀴마다 1.2초 멈춤, 끝 뒤 40 띄워 다시 이어짐, Reduce Motion에서는 …로 줄임) → 6 → Body/S 두 줄 "H 14° · L 8°" / "until 9 PM"(줄 간격 2 — 24시간 안에 날씨가 바뀌는 첫 3시간 예보 시각, 맑음 → 맑은 밤은 바뀜으로 치지 않음) → 14 → **3D 날씨 아이콘 64**(우측, 원형 배경 없음 — [§2.4](../01-foundations.md)). 날씨가 없으면 bg/muted 원 + `cloud`.
   - 구분선 hairline(기기 1픽셀, 3× 화면 0.33) fg/muted 40 %(Picks head 글자 색) → 12 → [**Picks head** → 8 → **Meal timeline**](한 묶음).
   - **Picks head**: Overline fg/muted "Picks for this weather" ··· **Refresh** 아이콘 버튼(`rotate-ccw` 32 원, 글자 없음). 탭할 때마다 같은 날씨·기온·무드에 맞는 **다른 요리**로 네 슬롯을 다시 채운다([§6.1](../05-behavior.md)).
   - **Meal timeline**: 4개 슬롯 가로 배치 — 이전 끼니 · **Now** · 다음 · 그다음. 각 슬롯 = 끼니 라벨 + 썸네일 원 + 예보 기온. Now 슬롯은 **선셋 그라데이션 링**.
     - **네 칸은 항상 같은 폭**: 타임라인은 카드 안쪽 폭(308)보다 **양쪽 13씩 넓다**(카드 바깥 가장자리에서 8 안쪽, 칸이 카드 가장자리에서 9). 칸 사이 2 → 390 화면에서 칸당 82(`flex: 1 1 0`). 라벨 길이와 관계없이 폭이 같고, 라벨은 칸 가운데 정렬.
     - 칸(Meal Slot 131:4278): 높이 hug, padding 8 0 10 — [라벨 Caption Strong(대문자 아님) → 7 → 썸네일 원 **74**] → 3 → **Weather Tag**(배경 없음, 높이 hug 32, padding 5 12 5 9, gap 5: 날씨 아이콘 18 + 기온 Body/L fg/default).
   - 빈 슬롯(아직 아무도 올리지 않은 시간대)은 점선 원 + `+` 36 → 8.1.
   - Mood Prompt(기분 입력)는 홈에 없다.
4b. **Air quality card — 대기질**([Air Quality Card 1284:1087](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1284-1087), Weather card 아래 **12**). 규칙 = [§6.11](../05-behavior.md), 문구 = `src/copy/airquality-copy.en.json`(영어만 — 모든 앱 언어에서 영어). **버튼 없음** — 대기질 상태와 텍스트로만 하는 집밥 추천 한 줄.
   - 면: **Weather card와 같은 리퀴드 글래스**(효과 스타일 **Surface/Liquid glass card** — Glass 굴절 0.5 · 깊이 16 · 빛 0.55 · 분산 0.15 · 서리 6 + 그림자, glass/surface 88 %, 1px bg/subtle) — 뒤 Mood wash가 비친다. 코드 `GlassSurface`: iOS 26+ 시스템 Liquid Glass(expo-glass-effect, glass/surface 35 % 틴트), 그 밖에는 블러 40 + glass/surface. radius 2xl 32 · padding 16 20 20 · gap 10 · 높이 hug(고정 높이 · 줄 수 제한 없음).
   - 위→아래: **머리 줄**(왼쪽 `wind` 16 + Body/S Strong fg/muted "Air quality"(간격 3) · 오른쪽 Caption fg/muted "As of 6:00 PM", 좁으면 다음 줄) → 구분선 hairline(기기 1픽셀, 3× 화면 0.33) fg/muted 40 %(Picks head 글자 색) → **등급 줄**(왼쪽 = 등급별 **다람쥐 얼굴** 48(54 칸, 배경 투명 PNG `assets/air/{good,normal,bad,very-bad}.png`) + 6 + Title/L "Good" · 오른쪽 = **세로 게이지** + PM10 / PM2.5 쌍(Caption fg/muted 이름 + 값 = 숫자 Body/M Strong "22" + 단위 **Body/S Strong(13)** "µg/m³" 붙여서, 둘 다 fg/default · 세로 가운데, 화면 낭독기는 "PM10 22 µg/m³", 게이지 · 쌍 사이 5) — 둘이 한 줄에 안 들어가면 쌍이 다음 줄 오른쪽으로, 등급은 단어 사이에서만 줄바꿈("Very / Unhealthy")) → 4 → **문구 상자**(**글래스**: 면 static/white 20 % + hairline glass/stroke 테두리 + Glass 효과(빛 0.8 · 각도 −45° · 굴절 0.8 · 깊이 20 · 분산 0.5 · 서리 4, 스타일 없음), 코드 `GlassSurface`, radius sm, padding 6 12 8 12 — [1281:20225](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=1281-20225)): Body/M(상자 폭을 채우고 줄바꿈, 잘림 없음) = **집밥 추천 문장 하나**(등급 × 시간대 템플릿에 동네 인기 요리 이름, 예 "Windows shut, hood on. 된장찌개 tonight?" — 맞는 요리가 없으면 등급 fallback, 규칙 [§6.11](../05-behavior.md)). 버튼 · 이동 없음(오래된 값 경고 줄 없음 — 머리 줄의 기준 시각으로 판단).
   - **세로 게이지**(Gauge — 26 × 54 칸 안 13 × 42, 숫자 없음): 폭 10 트랙(radius 5, 투명도 90 %) + 점 13(등급 색 35 % + 등급 색 빛) · 안쪽 흰 점 9. **위로 갈수록 깨끗함.** 좋음 = `air/good` 트랙(위 15 % 진하게 → 아래 92 %에서 사라짐), 매우나쁨 = `air/very-bad` 같은 모양. **보통 · 나쁨은 한 트랙을 같이 쓴다**(위 `air/normal` → 가운데 `fg/disabled` → 아래 `air/bad`): 보통은 위쪽 절반, 나쁨은 아래쪽 절반. 등급 안에서는 값에 따라 점이 오르내리고(§6.11 `gaugeDot`), 값이 바뀌면 0.6초에 걸쳐 미끄러진다. 점의 빛 색 = 등급 색. 화면 낭독기는 게이지를 건너뛰고 등급 · 농도를 읽는다.
   - **AQI 숫자는 보여 주지 않는다.** 등급 · PM10 · PM2.5 농도 · 기준 시각만. 데이터 출처는 **1.2 Sign in** 하단.
   - 상태(머리 줄에 시각 없음 + 구분선 아래): 읽는 중 = "Checking the air in your neighborhood…" + 스켈레톤(최대 10초, 이후 noData) · 기기 위치 없음(권한 거부 · 9.7 도시 선택) = locationDenied 문구 + Button Outline S "Turn on location"(→ 위치 권한) · 못 읽음 = noData 문구 + "Try again".
   - 2.5 Location off(도시도 없음) 화면에는 두지 않는다(Location card가 이미 위치를 묻는다). 2.6 날씨 없음이어도 대기질은 따로 읽어 보여 준다.
5. **Block · feed — 피드** (Weather card 아래, 전체 폭, padding-top 24, 게시물 사이 간격 없음 — 각 Feed Post의 아래 padding 18) — 홈의 중심은 **날씨에 맞는 요리 추천**(Weather card의 끼니 슬롯 + 이 피드). Today’s pick 카드 · Nearby card(Similar Bites)는 없다(2.1 19:191에서 뺌):
   - 피드 헤더 · Similar 칩 줄은 없다. **Feed Post ×N**([§3.3](../02-components.md))만 이어진다. 사진이 여러 장이면 사진 칸을 **옆으로 넘겨** 한 장씩 본다(7.1과 같은 페이징, Photo Counter "n / total"이 따라 바뀜). 어느 사진을 탭해도 7.1.
   - 20개 이상이면 끝에 **Loading more**(16px 원호 스피너 fg/accent + Caption fg/muted `Loading more like this…`).
   - **Tab bar spacer** 96px.
   - 피드 내용 규칙은 [§6.7](../05-behavior.md).
8. [A] TabBar(Home, CreateFAB 포함) · [A] Home Indicator · [A] Toast(새로고침 안내, TabBar 위 96).
- 다른 탭에서 돌아왔을 때 날씨를 이미 읽어 두었으면 2.7 스켈레톤 없이 바로 보인다. 탭 상태는 유지된다(스크롤 위치 · 피드 그대로, [§6.4](../05-behavior.md)).

### 2.1 Home · Rainy evening — [19:191](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=19-191)
- 데이터: "Tue, Oct 27 · Mapo, Seoul" / "Rainy evening" / 12° Light rain / H 14° · L 8° · until 9 PM.
- 슬롯: Lunch 13° · **Now** 10° · Late 8° · Dawn 7°(빈 슬롯).
- 이동: Lunch/Now/Late → 7.1 · Dawn(빈) → 8.1 · Story card → 7.1(Acorn Tag = 도토리 토글) · Similar Bites → 2.4 · 피드 사진 → 7.1 · 피드 댓글 → 7.2 · 피드 ⋯(남의 게시물만 보임) → 7.3 신고 · 차단 시트(Community와 같음, 차단하면 그 사람 게시물 빼고 다시 불러옴) · 탭바 Community 4.1 / Timer 5.1 / Profile 6.1 · FAB → 8.1.
- 스크롤: 세로(피드 무한). 아래로 스크롤하면 TabBar(+CreateFAB)가 아래로 숨고, 위로 조금만 올려도 다시 나타난다([§3.1](../02-components.md)). Home 탭을 다시 누르면 맨 위로. 별도 화면 없음.
- **피드**(예시 데이터):

  | # | Name | Meta | Weather(아이콘) | 사진 | Counter | 💬 | Caption |
  |---|---|---|---|---|---|---|---|
  | 1 | minji.cooks | Mapo, Seoul · 40m | Rainy 12° (`cloud-rain`) | kimchi1 | 1 / 3 | 18 | Old kimchi from my mom’s fridge — the sourer, the better on a rainy night. |
  | 2 | jae.eats | Sinchon, Seoul · 1h | Drizzle 11° (`cloud-drizzle`) | hotpot | 1 / 4 | 9 | Budae jjigae for four. Spam, rice cakes, and one slice of cheese melting on top. |
  | 3 | sora.home | Incheon · 2h | Rainy 10° (`cloud-rain`) | tofu | 1 / 2 | 6 | Sundubu with a cracked egg — silky tofu for a grey afternoon. |

  사진 위 태그: Weather Tag = Weather 열의 아이콘 + 기온(예: `cloud-rain` `12°`), Acorn Tag = 1번 95 · 2번 74 · 3번 44 (2.6도 동일).

### 2.2 Home · Clear morning — [19:491](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=19-491)
- "Wed, Oct 28 · Haeundae, Busan" / "Clear morning" / 19° "Clear and breezy" / H 24° · L 16°.
- 슬롯: **Now** · Lunch 23° · Snack 24° · Dinner 20°(빈 → 8.1).
- Pick: "Naengmyeon, icy and bright". 무드 = clear.
- **피드**(예시 데이터):

  | # | Name | Meta | Weather | 사진 | Counter | 💬 | Caption |
  |---|---|---|---|---|---|---|---|
  | 1 | jae.eats | Haeundae, Busan · 1h | Clear 21° (`sun`) | naeng | 1 / 3 | 12 | Icy broth, a splash of vinegar, mustard on the side. Summer isn’t over in Busan. |
  | 2 | hana.kitchen | Suyeong, Busan · 2h | Clear 22° (`sun`) | bibimguksu | 1 / 2 | 7 | Bibim guksu with cucumber ribbons — sweet, spicy, and cold. |
  | 3 | dongwoo.b | Seomyeon, Busan · 3h | Sunny 23° (`sun`) | bingsu | 1 / 1 | 4 | Patbingsu after lunch. Too early? Never. |

  사진 위 태그: Weather Tag = Weather 열의 아이콘 + 기온, Acorn Tag = 85 · 54 · 39.

### 2.3 Home · Snowy night — [26:647](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=26-647)
- "Thu, Oct 29 · Sapporo" / "Snowy night" / "Light snow" −4° / H −1° · L −7° · until midnight.
- 슬롯: Dinner · **Now** −2° · Dawn −7° · Breakfast −6°(빈 → 8.1).
- Pick: "Miso butter corn ramen, late". 무드 = snow(야간 톤).
- **피드**(예시 데이터):

  | # | Name | Meta | Weather | 사진 | Counter | 💬 | Caption |
  |---|---|---|---|---|---|---|---|
  | 1 | aoi.sapporo | Sapporo · 20m | Snowy −4° (`cloud-snow`) | ramen1 | 1 / 3 | 21 | Miso butter corn ramen at 11 PM. The snow can wait. |
  | 2 | kenji.eats | Otaru · 1h | Snowy −3° (`cloud-snow`) | ramenEgg | 1 / 2 | 8 | Shoyu ramen, jammy egg, steamed-up windows. |
  | 3 | yuki.home | Asahikawa · 2h | Heavy snow −7° (`snowflake`) | misoSoup | 1 / 1 | 5 | Just miso soup and rice tonight. That’s enough. |

  사진 위 태그: Weather Tag = Weather 열의 아이콘 + 기온, Acorn Tag = 108 · 60 · 32.

### 2.4 Eat this nearby — [99:3302](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=99-3302)
- 목적: 오늘의 픽 요리를 파는 **주변 식당 리스트**(지도 아님). 스크롤.
- 블록: StatusBar → 헤더 행 IconButton(Soft, M) 뒤로 → 제목 "Kimchi jjigae nearby" → 필터 칩: **Open now**(Selected) · Walkable · Under ₩10,000 → 장소 카드 리스트(각 카드: 사진, 메타 "350 m · 5 min walk · open till 22:00", 식당명 Title/M, "Kimchi jjigae · ₩9,000", 도토리 수 212, 메모 "Aged kimchi, pork belly").
  - Mapo Jjigae House — 350 m · 5 min · till 22:00 · ₩9,000 · 212 · Aged kimchi, pork belly
  - Seogyo Kitchen — 700 m · 9 min · till 23:00 · Kimchi jjigae set ₩10,000 · 96 · Tuna, extra tofu
  - Hapjeong Sikdang — 950 m · 12 min · till 21:30 · ₩8,500 · 74 · Comes with rice refill
- 화면 위 **날씨 카드**는 2.1 Weather card의 Now 줄과 같은 규칙(기온 · 상태 · H/L · until · 오른쪽 3D 날씨 아이콘 56).
- 정렬: 거리 오름차순. 필터 기본값 Open now.
- 이동: 뒤로 → 2.1 · 카드 탭 → 기기의 지도 앱으로 길찾기(카카오맵 · Apple 지도 · Google 지도 중 설치된 것, 목적지 = 식당 좌표). 앱 안 지도 화면은 없다.

### 2.5 State · Location off — [76:2923](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=76-2923)
- 노트: *Home still works. Defaults to the last chosen city and invites a manual pick — never blocks the feed.*
- 블록: StatusBar → ScreenHeader(로고 + 벨, 오버라인 "Location off · showing Seoul", 제목 "Hello there" — wash 없음) → 안내 카드: "Weather unknown" / "Where are you cooking?" / Button Primary M "Choose city" + Outline M "Allow location" → 피드(2.1과 같은 Block · feed, 날씨 조건 없이 최신순) → TabBar/FAB. (Figma 2.5의 Pick Card는 Today’s pick을 뺀 뒤 코드에 없다.)
- 이동: Choose city → 9.7 · Allow location → (권한) 2.1.

### 2.6 State · Weather unavailable — [108:3297](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=108-3297)
- 노트: 홈과 **같은 화면 구조**를 유지하고, 날씨 대신 **지금 시간(끼니) + 내 취향**(도토리·저장·다이어리 기록)으로 추천. 날씨 카드를 탭하면 다시 불러온다.
- 차이점만:
  - 오버라인 "Tue, Oct 27 · Mapo, Seoul · 6:40 PM", 제목 "Dinner time".
  - 날씨 읽기: 로그인 전에는 날씨를 읽지 않고(날씨 서버는 로그인한 사용자만 받음), **처음 로그인 · 로그아웃 후 다시 로그인하는 순간 바로** 다시 읽는다. 읽기에 실패하면 10분 캐시에 두지 않고 다음 화면에서 다시 시도한다.
  - **Weather card는 2.1과 같은 규격**(350×308, Now 줄 높이 68): 큰 숫자 "--°" · 상태 "No weather yet" · 보조 "Tap ↻ to retry" · 오른쪽 `cloud`(fg/muted). Picks head = "Picks for your taste" + Refresh(탭 → 날씨 다시 불러오기).
  - 슬롯 라벨 아래 숫자 = 시간(Lunch 12:30 · Now 7:00 · Late 10:00 · Dawn 7:30).
  - Story: "Kimchi jjigae — you gave stews 12 acorns this month".
  - Mood wash = `Mood/overcast`(Figma 108:3298). 날씨 데이터가 없으므로 **날씨 모션은 숨기고 멈춘다**(wash 그라데이션만).
  - 피드: 2.1과 같은 규칙(현재 날씨가 없으면 정렬 없이 최신순).
- 이동: 날씨 카드("6:40") 탭 → 재시도 → 성공 시 2.1. 나머지는 2.1과 동일.

### 2.7 State · Loading — [76:2961](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=76-2961)
- 노트: *Skeletons echo final layout; the weather gradient fades in first so the mood arrives before content.*
- **2.1과 같은 위치·크기**의 스켈레톤(막대 = bg/muted, 카드 = bg/subtle + 1px border/default). 위→아래:
  1. Mood wash(실제 그라데이션, 가장 먼저 표시)
  2. StatusBar
  3. **헤더는 스켈레톤이 아니라 실제 ScreenHeader**(로고 · 벨 · 날짜 · 제목)가 그대로 보인다. 본문만 shimmer.
  4. **Weather card 스켈레톤** 350×239 r32(padding 20): [기온 96×56 r12 + 줄 110×14·150×12] → 구분선 → 끼니 슬롯 4칸(라벨 36×10 · 원 52 · 기온 28×10)
  5. 피드(padding-top 40): 헤더(150×11, 220×24) → 칩 4개(높이 36, 폭 49/110/72/92) → 게시물 1개(아바타 32 + 줄 2개, 사진 390×440 r4)
  6. TabBar(Home, Expanded, CreateFAB 포함) · Home Indicator. 스크롤 없음.
- shimmer: 좌→우 1.2초 반복, bg/muted ↔ bg/emphasis.
- 순서: Mood wash 페이드인(200ms) → 콘텐츠 페이드인. 프로토타입상 1.2초 후 → 2.1.

---

### 2.8 Notifications — [356:8637](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=356-8637)
- 진입: Home · Community 헤더(ScreenHeader)의 `bell`. 푸시 알림을 탭해도 해당 화면으로 바로 가고, 이 목록에서 읽음 처리된다.
- 골격: StatusBar → TopBar(Inline) "Notifications"(뒤로 · 오른쪽 `settings` → 9.4) → 필터 칩 **All**(Selected) · Activity · For you → 그룹별 **Notification Row** 목록 → "Notifications older than 30 days are cleared." 세로 스크롤(390×992).
- 그룹: **NEW**(안 읽음, 배경 bg/accent-subtle + 점) → **TODAY** → **THIS WEEK** → EARLIER.
  | 종류 | 예시 문구 | Lead · Badge | 오른쪽 | 탭 → |
  |---|---|---|---|---|
  | 도토리(반응) | "minji.cooks and 11 others gave acorns to your Kimchi jjigae for one." | Avatar · `acorn-color` | 사진 썸네일 | 7.1 |
  | 댓글·답글 | "hana.kitchen commented: “Need this tonight…”" | Avatar · `message-circle` | 썸네일 | 7.2 |
  | 날씨 픽(For you) | "Rain starts around 6 PM in Mapo. Today’s pick: …" | 아이콘 원 `cloud-rain`(현재 날씨) | — | 2.1 |
  | 새 팔로워 | "kenji.eats started following you." | Avatar · `user` | Button S **Follow back**(이미 팔로우 중이면 숨김) | 4.5 |
  | 주방 타이머 | "“Simmer the stew” is done. Back to step 3?" | 아이콘 원 `timer` | — | 5.1 |
  | **게시물 조치**(신고 처리 결과) | "Your dish “Late-night ramen” is hidden — reported as Spam or advertising. Tap to see why or appeal." | 아이콘 원 `flag` | — | 이유·이의 제기(9.8 Contact support의 Appeal) |
  | 내일 예보 픽 | "Clear and 21° tomorrow morning — your daily pick arrives at 7:30 AM." | 아이콘 원 `sun` | — | — |
- 묶기: 같은 게시물의 도토리는 1시간 단위로 "A and N others"로 합친다. 댓글은 각각.
- Activity = 도토리 · 댓글 · 팔로워 · 메시지, For you = 날씨 픽 · 예보 · 타이머.
- 이동: 뒤로 → 이전 화면 · `settings` → 9.4.

### 2.8b State · No notifications — [356:8998](https://www.figma.com/design/GL8f8wHgzzK4GDUffY4NPW/ONGDALSAEM-1.0-%E2%80%94-Design-System---UI?node-id=356-8998)
- 2.8과 같은 상단. 가운데 빈 상태: 72 원(bg/muted) + `bell` 30 → "All quiet for now"(Title/L) → "Acorns, comments, new followers and weather picks will show up here." → Button Outline M "Notification settings" → 9.4.
- OS 알림이 꺼져 있으면 9.4와 같은 Inline Banner "Notifications are off in system settings · Turn on"을 맨 위에 둔다.

### 2.9 Search — (Figma 프레임 없음, 코드 기준)
- 여는 곳: 탭 화면 ScreenHeader 대제목 줄의 검색 버튼(Home · Community · Timer 같은 자리, 프로필에는 없음). 푸시 화면, TabBar 없음. 키보드는 들어오는 애니메이션이 끝난 뒤 열린다(동시에 열면 화면 이동이 끊겨 보임).
- **검색 바**(위 safe area + 8, 좌우 20): 높이 48 pill(radius full, bg/muted, 안쪽 좌우 12, gap 8) — `chevron-left` 22(→ Back) · 입력칸 Body/M "Dishes, ingredients, moods" · 글자가 있으면 `x` 18(입력 비움) · `search` 22 fg/accent(검색 실행, Return과 같음).
- **입력칸이 비었거나 2글자 미만 · 검색 전**: "Recent searches"(Title/S) + 오른쪽 "Clear all"(Body/S fg/muted, 있을 때만) → 행(위아래 12, 구분선 border/default): 36 원(bg/muted) + `clock` 18 · 검색어 Body/L · 날짜(Body/S fg/muted, 언어별 월·일) · `x` 18(하나 지우기). 최대 10개, 기기에만 저장(`search.recent` — 3.4의 Community 최근 검색과 따로). 없으면 "No recent searches yet."
- **2글자 이상 입력 중**: 제안 행(같은 모양, 원 안 `search`) — 모든 공개 게시물 이름에서 많이 나온 순 5개, 입력한 부분 fg/accent, 오른쪽 "{n} dishes"(Caption fg/muted). 누르면 그 이름으로 검색.
- **검색 결과**: 컨텍스트 "{n} dishes for “{q}”"(Body/S Strong fg/secondary) → Dish grid(2열, 3.5와 같음) — 모든 공개 게시물에서 이름 · 설명 · 기분 태그 일치, 최신순. 0개면 3.3과 같은 EmptyState(L) `search` "Nothing for “{q}” yet" / "Try another word or a mood tag." + 칩 #cozy · #comforting · #spicy(→ 4.2).
- 이동: 결과 카드 → 7.1 · 칩 → 4.2 · 입력칸을 다시 누르면 최근 검색 / 제안으로 돌아간다.

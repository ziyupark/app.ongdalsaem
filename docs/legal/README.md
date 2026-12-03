# ongdalsaem 법률 문서

앱 9.8 Help & policies가 여는 웹 문서 원본이다. 한국어(ko)가 한국 사용자에게 공식본, 그 밖의 언어는 영어(en)를 연다(`src/lib/legal.ts`).

| 문서 | 한국어 | English | `LEGAL_URLS` 키 |
|---|---|---|---|
| 이용약관 | [ko/terms.md](ko/terms.md) | [en/terms.md](en/terms.md) | `terms` |
| 개인정보처리방침 | [ko/privacy.md](ko/privacy.md) | [en/privacy.md](en/privacy.md) | `privacy` |
| 위치기반서비스 이용약관 | [ko/location-terms.md](ko/location-terms.md) | [en/location-terms.md](en/location-terms.md) | `location` |
| 커뮤니티 가이드라인 | [ko/community-guidelines.md](ko/community-guidelines.md) | [en/community-guidelines.md](en/community-guidelines.md) | `guidelines` |
| 도움말 | [ko/help.md](ko/help.md) | [en/help.md](en/help.md) | `help` |

## 게시
Notion 공개 페이지 [ongdalsaem 법률 문서 · Legal](https://nickel-baboon-3ba.notion.site/ongdalsaem-Legal-42874c63e8218147adeac26993cb8d6e) 아래 10개 하위 페이지(ko 5 · en 5). 문서를 고치면 Notion과 이 폴더를 함께 고친다 — 링크는 바뀌지 않는다.

## 게시 전에 채울 것
- `[운영자 성명]` · `[시행일]` 자리표시자 — 모든 문서
- 사업자로 등록하면 상호 · 사업자등록번호 · 주소를 개인정보처리방침 1조와 위치기반서비스 약관 1조에 추가
- 위치정보: 한국에서 위치기반서비스를 제공하려면 **방송통신위원회에 위치기반서비스사업 신고**가 필요하다(위치정보법 제9조). 신고 후 위치 약관의 신고 사항을 채운다.
- 이용약관 3조 4항의 `[커뮤니티 가이드라인]`은 게시한 가이드라인 페이지 링크로 바꾼다.
- App Store Connect · Play Console에 개인정보처리방침 URL(privacy en) · 지원 URL(help en)을 넣는다.
- 위치정보 이용 · 제공사실 확인자료 = `location_access_log`(마이그레이션 20261206000000). 열람 요청이 오면 SQL 편집기에서 `select purpose, recipient, created_at from location_access_log where user_id = '<id>' order by created_at desc;`로 뽑아 메일로 보낸다.
- Sentry 행(개인정보처리방침 4조): Sentry 조직의 데이터 리전이 EU면 국가를 독일로, 요금제 보관 기간이 90일과 다르면 기간을 고친다.
- ✅ `[서버 리전 국가]`: Supabase Region = ap-northeast-2(서울) → 대한민국(서울)으로 채움(2026-12-03).
- 이 문서는 앱 코드와 설정에서 확인한 사실로 쓴 초안이다. 출시 전에 법률 전문가 검토를 권한다.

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
- ✅ 운영자 성명(박지유 / Ziyu Park) · 시행일(2026.12.31) · 서버 리전(대한민국 서울) · Sentry 리전(미국) · 받는 자 연락처 · 이용약관 6조 4항 가이드라인 링크 — 2026-12-03 채움
- ✅ 위치 약관 1조: 사업자등록 없이 출시하기로 해서(2026-12-03) 주소 · 전화 · 신고 번호 자리를 빼고 운영자 이메일만 남김
- 나중에 사업자등록 · 위치기반서비스사업 신고(위치정보법 제9조)를 하면 위치 약관 1조에 상호 · 주소 · 전화 · 신고 번호 · 신고일을 다시 넣는다
- Sentry 요금제 보관 기간이 90일과 다르면 개인정보처리방침 4조 Sentry 행의 기간을 고친다.
- App Store Connect · Play Console에 개인정보처리방침 URL(privacy en) · 지원 URL(help en)을 넣는다.
- 위치정보 이용 · 제공사실 확인자료 = `location_access_log`(마이그레이션 20261206000000). 열람 요청이 오면 SQL 편집기에서 `select purpose, recipient, created_at from location_access_log where user_id = '<id>' order by created_at desc;`로 뽑아 메일로 보낸다.
- 이 문서는 앱 코드와 설정에서 확인한 사실로 쓴 초안이다. 출시 전에 법률 전문가 검토를 권한다.

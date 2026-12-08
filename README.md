# 안다만 여행 일정 · 2026.12.18–30

공유받는 사람이 모바일과 데스크톱에서 보는 정적 여행 일정 웹페이지입니다.

**바로 보기: https://ssapo.github.io/phuket-trip/**

이 저장소는 위 웹페이지의 소스입니다. 화면은 `index.html` 한 파일로 만들어집니다(HTML·CSS·JS 인라인, 날짜별 일정은 `trip-data` JSON, 여정 지도는 인라인 SVG). main 브랜치에 푸시하면 GitHub Pages로 자동 배포됩니다.

## GitHub Pages 배포

1. 여행 전용 저장소를 만들고 `index.html`과 이 문서를 기본 브랜치 루트에 업로드합니다.
2. Settings → Pages → Build and deployment → Source에서 **Deploy from a branch**를 선택합니다.
3. 기본 브랜치와 **/(root)**를 선택하고 Save 합니다.
4. GitHub Pages 배포가 완료되면 Settings → Pages가 표시하는 실제 URL을 공유합니다.

별도의 패키지 설치나 빌드가 없습니다. 기본 브랜치 변경을 저장하면 GitHub Pages가 다시 배포합니다. 배포에는 시간이 걸리므로 변경 즉시 실시간 동기화되는 것은 아닙니다.

## 일정 수정

`index.html`의 `trip-data` JSON과 상단 숙박 요약·예약 체크 항목을 함께 변경하세요. ChatGPT에 변경을 요청해서 커밋하도록 해도 됩니다.

매 수정 시 `trip-version` 메타 값을 새로운 값으로 바꾸고, 하단 업데이트 날짜도 변경하세요. 열린 페이지는 60초마다 버전을 확인하며, 새 배포를 확인하면 새로고침합니다. 오프라인에서는 기존 화면을 유지합니다.

방문자의 화면에는 코드 편집 기능이 없습니다. 일정 수정은 GitHub 저장소에 쓰기 권한이 있는 사람이 수행합니다. 이 페이지는 로그인·초대 인증이 없는 일반 공유 페이지입니다. `noindex`는 검색엔진 색인 억제 요청이며 접근 제한이 아닙니다. 개인 예약번호나 여권·연락처를 넣지 마세요.

## 현재 계획 상태

- 숙박: 18→19 푸켓(공항 근처 또는 푸켓타운, 미정), 19→21 피피, 21→23 꼬란타, 23→24 찰롱, 24→28 선상, 28→29 나이양.
- 19→21 피피 숙소는 Phi Phi at Pier Hotel(톤사이 선착장 앞)로 예약 완료.
- 21→23 꼬란타 숙소는 Twin Lotus Resort(끌롱다오 해변)로 예약 완료.
- 23→24 찰롱 숙소는 The One Cozy Vacation Residence로 예약 완료. 체크인 23일 15:00부터, 체크아웃 24일 12:00까지(태국 현지 시각).
- 28→29 나이양 숙소는 L'esprit de Naiyang Beach Resort로 예약 완료. 체크인 28일 14:00부터, 체크아웃 29일 12:00까지(태국 현지 시각).
- 섬 이동 배편 세 구간은 후보편입니다. 18→19 첫날 푸켓 숙소는 미정입니다.
- [Nice Dive Lanta](https://www.nicediveclub.com/en/scuba)에서 12/22 다이빙 2명 예약과 안전서류 접수를 확인했습니다. 힌무앙·힌댕 코스는 추가 손님 2–3명이 필요하다는 안내를 받았으며, 최종 코스·인원 확보·출항과 복귀 시각·Twin Lotus 픽업은 확인이 필요합니다. 최초 견적은 국립공원 입장료 포함 1인 5,600바트(2인 11,200바트)입니다.
- 24일 픽업과 28일 마지막 다이빙 종료·하선 시각은 선사에 확인해야 합니다.
- 귀국편은 12/29 22:55 푸켓 출발, 12/30 06:40 인천 도착 일정입니다. 비행 전 간격은 28일 실제 마지막 다이빙 종료 시각으로 확인합니다.

## 섬 이동 배편과 출발 전 준비

| 현지 날짜 | 후보 시간 | 선착장 | 온라인 예매 |
|---|---|---|---|
| 12/19 푸켓 → 피피 | 13:30 → 15:30 | 라싸다 선착장 → 피피돈 톤사이 선착장 | [Andaman Wave Master 공식 예매](https://www.andamanwavemaster.com/booking/availability.html?rou_from_id=1&rou_to_id=3&checktrip=oneway&checkin=2026-12-19&adults=2&children=0&infant=0&classify_id=1&chktypeticket=Ferry) |
| 12/21 피피 → 꼬란타 | 11:00 → 11:30 | 톤사이 선착장 → 살라단 선착장 | [Bundhaya · SmartEnPlus 예매](https://www.smartenplus.co.th/trips/detail/koh-phi-phi-to-koh-lanta-1357) |
| 12/23 꼬란타 → 푸켓 | 13:00 → 14:30 | 살라단 선착장 → 라싸다 선착장 | [Bundhaya · SmartEnPlus 예매](https://www.smartenplus.co.th/trips/detail/saladan-pier-koh-lanta-to-phuket-677) |

12/8 조회한 시간입니다. 21·23일 편은 판매 시간표에서 확인했습니다. 예매 시 날짜별 좌석·최종 요금·수하물·체크인 조건을 확인합니다. [공개 일정의 배편 섹션](https://ssapo.github.io/phuket-trip/#ferries)에 선착장 지도와 비교 링크가 있습니다.

12/18 푸켓 도착 전 [태국 이민국 TDAC](https://tdac.immigration.go.th/arrival-card/#/home)를 무료 제출하고 QR을 저장합니다. 권장 작성일은 12/16–17이며, 첫날 숙소 영문 주소가 필요합니다. 앱·입국 서류·다이빙 장비는 [공개 일정의 준비물](https://ssapo.github.io/phuket-trip/#preparation)에서 확인합니다.

## 18→19 숙소 후보 (12/18 체크인 → 12/19 체크아웃, 성인 2명 1실)

2026.10.16 Google 호텔·Google 지도 조회. 아래 4곳 모두 해당 날짜 예약 가능으로 확인. 가격은 1박 표시가이며 최종 결제 단계의 세금·취소 조건은 예약 전에 다시 확인한다. 숙소는 아직 결정·예약하지 않았다.

| 숙소 | 구글 평점 | 1박 (12/18–19) | 라사다항까지 차 / 도보 | 메모 |
|---|---:|---:|---|---|
| [Laoteng Boutique Hotel](https://www.google.com/maps/place/?q=place_id:ChIJfSjT2-ExUDARCJ41yY0yFaM) | 4.9 (160) | ₩80,327 (공식, 12/11까지 무료 취소) | 8분 / 42분 | 청결 평가 매우 좋음. 엘리베이터 없음, 저가 객실은 창문 없음 |
| [EcoLoft Hotel](https://www.google.com/maps/place/?q=place_id:ChIJHQ8i4vgxUDAR_f03Fs_yias) | 4.5 (655) | ₩59,960 (공식) · 무료 취소 요금 ₩90,467 (12/15까지) | 10분 / 45분 | 청결 평가 양호, 루프탑 수영장, 무료 미니바 |
| [Our Nomad Boutique & Cafe](https://www.google.com/maps/place/?q=place_id:ChIJNbqBy-4xUDARilikHAlsyf4) | 4.7 (229) | 개인 트윈 ₩42,560 (12/10까지 무료 취소) | 7분 / 40분 | 호스텔(개인실 있음). 늦은 도착 수용 후기, 공항버스 종점 앞 |
| [HOP INN Phuket Old Town](https://www.google.com/maps/place/?q=place_id:ChIJw5IujOMxUDARk73LiwrqaF8) | 4.6 (794) | ₩76,311 (12/16까지 무료 취소) | 15분 / 1시간 4분 | 항구에서 가장 멂 |

- 이동 시간은 Google 지도 길찾기 기준(조회 시점 교통)으로, 숙소 간 비교용이다. 목적지는 Rassada Pier/Rassada Harbour.
- 짐을 끌고 도보 10–15분 + 평점 4.5 이상을 동시에 만족하는 숙소는 찾지 못했다.
- 항구와 직선 1.4km인 시레섬 숙소(So View Phuket Resort 4.6, Green Gen Hotel 4.6)는 운하를 돌아가야 해 도보 약 69분(차 12분)이라 도보 후보에서 제외.
- Siray House는 소개상 도보 18분이지만 "도보 50분이라 차량 이용" 후기가 있어 도보 후보에서 제외.
- Green Dreams Guesthouse(4.9)는 해당 날짜에 도미토리 침대만 남아 2인 1실 후보에서 제외.
- 공항 → 푸켓타운은 차로 약 1시간. 21:25 착륙이면 체크인은 23시–자정 예상이라 늦은 체크인 가능 여부를 예약 전에 확인한다.

## 21→23 꼬란타 숙소 (Twin Lotus Resort, 예약 완료)

- 위치: [Twin Lotus Resort](https://www.google.com/maps/place/?q=place_id:ChIJp_P9_78DTjARPRKO_knEWGw) · 끌롱다오 해변 앞. 구글 평점 4.4 (1,018).
- 살라단 선착장까지 직선 약 1.3km. 야시장과 가깝다는 후기.
- 다이빙샵은 섬 전체 호텔 픽업이라 숙소와 무관. 바다 전망 방 배정은 체크인 전에 요청.

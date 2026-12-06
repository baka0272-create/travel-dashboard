# 규슈 여행 대시보드 (예시 데이터)

> ⚠️ **예시 데이터 / Sample data — 가상 일정입니다.**
> 이 저장소의 모든 날짜, 숙소, 식당, 교통편, 금액, 날씨는 화면 구성을 보여 주기 위해 지어낸 값이에요. 실제 예약이나 실제 여행 기록이 아닙니다.

## 이게 뭔가요?

AI 여행 에이전트가 만들어 주는 **여행 계획 대시보드**를 일반 웹페이지로 옮긴 예시예요. 한 화면에서 아래를 모아 봅니다.

- **요약/날씨**: D-day, 이동 경로, 환율, 일별 날씨 카드(지역 전환)
- **숙소**: 박별 숙소 카드(객실, 플랜, 체크인, 취소 조건, 지도 링크)
- **일차별 일정**: 일차 탭, 시간순 타임라인, 이동 안내, 하루 동선 구글지도 링크
- **교통**: 항공·버스·열차 카드
- **쇼핑리스트**: 가게별 품목, 엔화와 원화 환산
- **식당**: 본선·대안·2차로 나눈 식당 카드
- **다른 계획·후보**: 다음 여행 후보

라이트/다크 모드 전환을 지원하고, 모바일 화면에서도 열려요.

## AI 에이전트로 만들었어요

원래는 개인 여행 AI 에이전트가 일정, 예약 정보, 날씨, 환율을 모아 매일 갱신하던 대시보드예요. 공개용으로 **모든 개인 정보를 걷어내고 가상의 봄 규슈 3박 4일 일정으로 바꿨습니다.**

## 열어 보기

- **웹에서 바로 보기**: <https://baka0272-create.github.io/travel-dashboard/>
- **내려받아서 보기**: 저장소를 받은 뒤 `index.html`을 브라우저로 열면 됩니다. 서버나 설치가 필요 없어요.

## 직접 고쳐 쓰기

데이터는 `src/App.tsx` 위쪽의 상수(`DAYS`, `STAYS`, `LEGS`, `SHOPS`, `FOOD_DAYS`, `SAMPLE_WX`)에 모여 있어요. 고친 뒤 다시 빌드하세요.

```bash
npm install
npm run build   # assets/app.js 생성
```

- `src/canvas.tsx`: 원본이 쓰던 캔버스 컴포넌트를 일반 React로 대체한 작은 호환 계층
- `assets/app.js`: 빌드 결과(React 포함, 외부 CDN이나 API 키 없음)

## 포함하지 않은 것

실제 예약번호, 좌석, 예약 이메일, 이름, 결제 금액, 상표 로고와 캐릭터 이미지, API 키, 비공개 주소는 이 저장소에 없습니다. 날씨와 환율도 실시간이 아니라 정적인 예시 값이에요.

---

# Kyushu Travel Dashboard (Sample Data)

> ⚠️ **Sample data — this is a fictional trip.**
> Every date, hotel, restaurant, transport leg, price and weather value in this repo is made up to show the layout. Nothing here is a real booking or a real travel record.

## What is this?

A sample **travel-planning dashboard**, originally produced by an AI travel agent and ported to a plain static web page. One page shows:

- **Overview / weather**: countdown, route strip, exchange rate, daily weather cards with a city switcher
- **Lodging**: per-night cards (room, plan, check-in, cancellation, map link)
- **Itinerary**: day tabs, a timeline, transfer hints, a one-tap Google Maps route per day
- **Transport**: flight, bus and train cards
- **Shopping list**: items per shop with JPY → KRW conversion
- **Restaurants**: main / backup / after-party picks
- **Other plans**: ideas for the next trip

Light and dark modes are supported and the layout works on phones.

## Built with an AI travel agent

The original dashboard was kept up to date by a personal AI travel agent (itinerary, bookings, weather, FX). For this public version, **all personal data was removed and replaced with a fictional 4-day spring trip around Kyushu.**

## How to open

- **Live page**: <https://baka0272-create.github.io/travel-dashboard/>
- **Locally**: clone the repo and open `index.html` in a browser. No server or install needed.

## Customize

Data lives in constants at the top of `src/App.tsx` (`DAYS`, `STAYS`, `LEGS`, `SHOPS`, `FOOD_DAYS`, `SAMPLE_WX`). Rebuild after editing:

```bash
npm install
npm run build   # writes assets/app.js
```

- `src/canvas.tsx`: a small shim replacing the agent canvas components with plain React
- `assets/app.js`: built output (React bundled in; no CDN, no API keys)

## Not included

Real reservation numbers, seats, booking emails, names, amounts paid, brand logos and character images, API keys and private endpoints are not in this repo. Weather and exchange rates are static sample values, not live data.

## License

MIT License. See [LICENSE](LICENSE).

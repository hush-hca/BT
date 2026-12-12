# 정정 결과 / Corrected backtest

2026-12-12

이전 수치는 거래 건수와 테이커 매수량 입력을 바꿔 읽어 철회했습니다. 원본 열을 바로잡자 거래는 62건뿐이었고 월평균 +0.054%, 최악월 -0.24%, 비용 두 배 +0.049%였습니다. 마지막 진입은 2023년 5월 8일이며 2026년에는 거래가 없었습니다. 양수 평균이지만 너무 희소해 후보에서 제외합니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.

We withdrew the original figures because the engine swapped trade count and taker-buy volume. With the source columns corrected, just 62 trades remained: +0.054% mean per month, -0.24% worst month and +0.049% mean at twice the cost. The last entry was on May 8, 2023. There were no trades in 2026. Rejected because trades were too sparse. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

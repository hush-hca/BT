# 정정 결과 / Corrected backtest

2026-12-12

백테스트 엔진이 거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류로 기존 수치를 철회했습니다. 원시 데이터 열의 매핑을 바로잡은 결과, 거래는 62건에 그쳤고 월평균 +0.054%, 최악월 -0.24%, 거래 비용을 두 배로 적용한 월평균 수익률은 +0.049%였습니다. 마지막 진입은 2023년 5월 8일이며 2026년에는 거래가 없었습니다. 평균 수익률은 양수였지만 거래 건수가 지나치게 적어 후보에서 제외합니다. 진입 및 청산 체결은 백테스트에서 가정한 결과이며, 2026년은 반복 사용한 비교 구간입니다. ChatGPT를 통해 정정된 거래 원장의 산술적 정합성만 별도로 검산했습니다.

We withdrew the original figures because the engine swapped trade count and taker-buy volume. With the source columns corrected, just 62 trades remained: +0.054% mean per month, -0.24% worst month and +0.049% mean at twice the cost. The last entry was on May 8, 2023. There were no trades in 2026. Rejected because trades were too sparse. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

## 연복리 수익률 / CAGR

**계좌 CAGR / Account CAGR: N/A.**
정정 후 탈락한 후보입니다. 철회 수치를 사용하지 않았으며 정정 자료에도 평가 계좌 NAV는 없습니다.
Rejected after correction. Withdrawn results are not reused; the corrected study does not have marked account NAV.

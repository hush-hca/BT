# 정정 결과 / Corrected backtest

2026-12-12

거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류로 이전 수치를 철회했습니다. 원시 데이터의 올바른 거래 건수 열을 사용해 다시 계산한 월평균은 +1.28%, 최악월 -10.34%, 거래 비용을 두 배로 적용한 전체 기간의 월평균 수익률 +0.83%, 2026년 비교 구간 비용 두 배 +0.38%/월입니다. 전체 달력일 기준 하루 평균 거래 건수는 2.23건이지만 진입이 발생한 날짜는 전체 기간의 40.78%입니다. 청산이 발생한 날짜의 비율은 40.18%입니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.

We withdrew the original figures because the engine swapped trade count and taker-buy volume. With the raw trade-count column, the mean was +1.28% per month, the worst month was -10.34%, and the doubled-cost mean was +0.83% overall and +0.38% in the 2026 comparison window. Entries averaged 2.23 per calendar day but occurred on only 40.78% of days. Exits occurred on 40.18%. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

## 연복리 수익률 / CAGR

**계좌 CAGR / Account CAGR: N/A.**
이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.
The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV.

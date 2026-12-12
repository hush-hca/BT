# 정정 결과 / Corrected backtest

2026-12-12

이전 수치는 거래 건수와 테이커 매수량 입력을 바꿔 읽어 철회했습니다. 거래 건수 원본 열로 다시 계산한 월평균은 +1.28%, 최악월 -10.34%, 비용 두 배 전체 +0.83%, 2026년 비교 구간 비용 두 배 +0.38%/월입니다. 달력일 평균은 2.23건이지만 실제 진입일은 전체의 40.78%입니다. 청산일 비중은 40.18%입니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.

We withdrew the original figures because the engine swapped trade count and taker-buy volume. With the raw trade-count column, the mean was +1.28% per month, the worst month was -10.34%, and the doubled-cost mean was +0.83% overall and +0.38% in the 2026 comparison window. Entries averaged 2.23 per calendar day but occurred on only 40.78% of days. Exits occurred on 40.18%. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

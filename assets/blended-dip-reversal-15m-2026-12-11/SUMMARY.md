# 정정 결과 / Corrected backtest

2026-12-12

구성 전략 두 개의 백테스트에서 거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류가 발생해 기존 결합 포트폴리오의 성과 수치를 철회했습니다. 정정된 네 가지 구성 전략의 청산일별 손익을 동일한 비중으로 합산했습니다. 청산월 기준 월평균 +1.43%, 최악월 -4.20%, 비용 두 배 전체 +0.97%, 2026년 비교 구간 비용 두 배 +0.06%/월입니다. 동일한 데이터를 사용해 구성 전략을 선택했으며, 독립 전략으로 검증한 결과가 아닙니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.

We withdrew the original blend figures after two components swapped trade count and taker-buy volume. We combined the four corrected component ledgers at equal weight on exit dates. The mean per month of exit was +1.43%, the worst month -4.20%, and the mean at doubled costs +0.97% overall and +0.06% in the 2026 comparison window. Components were selected using the same history. This blend has no independent validation. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

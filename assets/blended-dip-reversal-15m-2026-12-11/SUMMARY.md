# 정정 결과 / Corrected backtest

2026-12-12

구성 전략 두 개의 백테스트에서 거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류가 발생해 기존 결합 포트폴리오의 성과 수치를 철회했습니다. 정정된 네 가지 구성 전략의 청산일별 손익을 동일한 비중으로 합산했습니다. 청산월 기준 월평균 +1.43%, 최악월 -4.20%, 비용 두 배 전체 +0.97%, 2026년 비교 구간 비용 두 배 +0.06%/월입니다. 동일한 데이터를 사용해 구성 전략을 선택했으며, 독립 전략으로 검증한 결과가 아닙니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.

We withdrew the original blend figures after two components swapped trade count and taker-buy volume. We combined the four corrected component ledgers at equal weight on exit dates. The mean per month of exit was +1.43%, the worst month -4.20%, and the mean at doubled costs +0.97% overall and +0.06% in the 2026 comparison window. Components were selected using the same history. This blend has no independent validation. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation.

실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.

기존 숫자는 철회된 상태입니다. 비용은 왕복 0.20%로 모델링했고 원시 데이터와 세부 설정은 공개하지 않습니다. / Previous figures remain withdrawn. Base round-trip modeled cost is 0.20%. Raw inputs and detailed settings are not published.

## 공용 자본 체결 민감도 / Shared-capital execution sensitivity

기존 실현 MDD -8.45%는 구성 원장의 청산 손익을 합산한 수치입니다. 공용 계좌의 낙폭을 나타내지 않으므로 결합을 가장 안정적인 전략으로 평가할 근거가 아닙니다. 체결 전에 알 수 있던 유동성 정보로 진입 후보를 정렬하고, 동일 종목 동시 보유 금지와 슬롯·현금 제약을 적용한 별도 모형을 비교했습니다. 서로 겹치는 신호를 한 계좌에 넣으면 선택된 거래와 결과가 달라집니다.

| 동시 슬롯 / 진입당 비중 | 평균 주당 진입 | 기본 월평균 / 최악월 / 평가 MDD | 2배 비용 월평균 / 평가 MDD | 2배 비용 2026년 비교구간 월평균 |
|---|---:|---:|---:|---:|
| 최대 30 / 1⁄30 | 46.66 | +2.680% / -8.90% / -37.93% | +1.287% / -48.28% | -0.645% |
| 최대 3 / 1⁄30 | 18.05 | 약 +0.35% / -3.97% / -15.41% | 약 -0.17% / 약 -33% | -1.111% |
| 최대 3 / 1⁄3 | 18.05 | 약 +3.7% / 약 -37% / 약 -88% | 약 -1.7% / 약 -99.6% | 약 -10.7% |

3슬롯에서 한 거래당 자본의 3분의 1을 쓰는 모형은 비용 두 배에서 최대 낙폭 약 99.6%를 기록했고 최종 NAV가 시작값의 약 0.019배였습니다. 강제 청산을 모형화한 결과가 아니라, 집중 배분과 비용에 자본이 거의 소진된 모형 결과입니다.

표는 고정된 세 가지 자본 배분 모형을 기본 왕복 0.20% 및 두 배 비용으로 비교합니다. 기간은 2020년 1월~2026년 11월 UTC, 83개월입니다. 월말 평가 NAV 변화율을 월별 수익률로 집계했습니다. 차트는 일말 평가 NAV, 표의 최대 낙폭은 15분 평가 NAV 기준입니다. 예정 청산 시점에 봉이 없으면 다음 가격이 관측된 봉의 종가까지 청산을 미뤘습니다. 현재가가 없는 동안 마지막 관측 가격을 평가에 사용했습니다. GPT 검산은 6개 시나리오의 원장·NAV 산술과 슬롯 한도를 대조했지만, 누락된 가격 기록이나 오래된 가격으로 표시된 평가 시점은 검증하지 못했습니다. 시가·종가에 실제 주문이 체결된 기록은 아니며, 펀딩비·호가 단위 체결·상장 편향과 새 표본은 검증하지 않았습니다. 2026년은 반복 확인한 비교구간입니다. **실전 승격 안 함.**

## 연복리 수익률 / CAGR

아래는 공용 자본 평가 모형입니다. 기존 청산일 합산 곡선의 계좌 CAGR은 N/A입니다.
Values use the separate marked shared-capital model. Account CAGR is N/A for the original exit-day aggregate.

| 모형 / Model | 경과 기간(UTC) / Elapsed window | CAGR |
|---|---|---:|
| 30슬롯, 소액 분산 · 기본 비용 / 30 slots, small allocations · base costs | 2020-01-01 → 2026-12-01 | +32.77% |
| 30슬롯, 소액 분산 · 비용 2배 / 30 slots, small allocations · double costs | 2020-01-01 → 2026-12-01 | +12.87% |
| 3슬롯, 소액 분산 · 기본 비용 / 3 slots, small allocations · base costs | 2020-01-01 → 2026-12-01 | +3.92% |
| 3슬롯, 소액 분산 · 비용 2배 / 3 slots, small allocations · double costs | 2020-01-01 → 2026-12-01 | -2.42% |
| 3슬롯, 집중 배분 · 기본 비용 / 3 slots, concentrated allocations · base costs | 2020-01-01 → 2026-12-01 | +5.49% |
| 3슬롯, 집중 배분 · 비용 2배 / 3 slots, concentrated allocations · double costs | 2020-01-01 → 2026-12-01 | -43.62% |

계산: (종료 잔액 ÷ 시작 잔액)^(365.2425 ÷ 경과일) − 1. 종료값은 마지막 봉의 평가 또는 출금 없는 모형의 종료 잔액입니다. 실제 수익률이 아닙니다.

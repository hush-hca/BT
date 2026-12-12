# Kimchi Premium: 1-Year Backtest / 김치 프리미엄 1년 백테스트

## What the 1-year data says / 1년 데이터 결과
- Period / 기간: 2025-11-28 ~ 2026-11-28, 8,739 hourly points. Upbit KRW-BTC and KRW-USDT vs Bybit BTC spot, daily USD/KRW. / 업비트 BTC·USDT 원화 vs 바이빗 BTC 현물, 일별 환율.
- Total premium P ranged -4.2% to 3.78%, median 0.34%, 5th-95th percentile -1.75% to 2.02%. / 총 김프 범위, 중앙값, 5~95% 구간.
- Share of hours: +1% or higher 27.8%, between -1% and +1% 53.7%, -1% or lower 18.5%. / 구간별 시간 비율.
- P and the USDT premium pT are almost identical (correlation 1.0); the coin-specific part pc stays within about +/-0.1% (BTC, ETH, XRP all alike). / 이 표본에서 전체 김치 프리미엄과 USDT 김치 프리미엄의 상관계수는 1.0이었습니다. BTC·ETH·XRP의 코인별 차이는 ±0.1% 안팎이었습니다.

## Backtest (BTC, 30-day max hold) / 백테스트
| Method | Trades | Per week | Win | Mean | PF | Cumulative | Max DD | First / second half |
|---|---|---|---|---|---|---|---|---|
| Swap holding · enter at +1% or higher, exit at +0.5% or lower | 29 | 0.56 | 79% | +0.50% | 12.1 | +15.50% | 0.5% | +0.48 / +0.54% |
| Reverse-premium hedge · enter at −1.5% or lower, exit at −0.5% | 14 | 0.27 | 71% | +0.52% | 5.3 | +7.50% | 1% | +1.20 / +0.25% |
| Hold domestic USDT · enter at −1% or lower, exit at −0.5% | 25 | 0.48 | 72% | +0.34% | 3.2 | +8.70% | 1.9% | +0.69 / +0.06% |
| Coin round trip · enter at −1.5% or lower, exit at −1% | 21 | 0.4 | 57% | +0.41% | 2.2 | +8.80% | 2.6% | +1.33 / +0.12% |

- Thresholds were picked from 129 combinations where both halves of the year were positive: selected after the fact. / 129개 조합 중 앞뒤 반기 모두 양수인 기준을 골랐으므로 사후 선택.
- Swap holding needs coins you already hold; it is the only method whose two halves match. / 보유 자산 교체는 코인을 이미 갖고 있어야 하며 전반기와 후반기의 성과가 유사했던 유일한 방식.
- Buying on reverse premium (hedge, USDT hold, coin trip) earned less in the second half. / 역프리미엄을 활용한 매수 방식은 후반기에 수익성이 낮아졌습니다.
- The backtest logged about 0.3 to 0.6 trades per week and 0.3% to 0.5% per trade. / 예상 거래 기회는 주당 0.3~0.6회이며, 거래당 예상 수익률은 0.3~0.5%입니다.

## Round-trip condition / 왕복 거래 수익 조건

(1 + p2) / (1 + p1) > (F1 × U1) / (F2 × U2).

## Limitations / 한계
- Transfer time, withdrawal limits, KRW-to-USD routes and fees are not modeled. Method 1A (buy abroad, sell at home) is excluded because the KRW return path is unknown. / 자산 전송 시간, 출금 한도, 원화에서 달러로 환전하는 경로 및 비용은 반영하지 않았습니다. 해외에서 매수해 국내에서 매도하는 1A 방식은 원화 자금 회수 경로가 확인되지 않아 제외했습니다.
- Fees are assumptions (USDT hold 0.15%, coin trip 0.40%, hedge and swap 0.25% round trip); no slippage; hourly closes; daily FX. / 수수료는 가정값, 슬리피지 제외, 시간봉 종가, 일별 환율.
- 14 to 29 trades per method: wide uncertainty. / 방식별 거래가 14~29건으로 적어 불확실성이 큽니다.
- Legal, tax and exchange rules are not judged here. / 법률, 세금 및 거래소 규정에 대한 판단은 이 연구에 포함하지 않았습니다.
- Not investment advice; no orders are placed. / 투자 권유 아님.

# Kimchi premium: Lite/Pro tool plan and 1-year backtest / 김프 Lite/Pro 툴 기획과 1년 백테스트

## What the 1-year data says / 1년 데이터 결과
- Period / 기간: 2025-11-28 ~ 2026-11-28, 8,739 hourly points. Upbit KRW-BTC and KRW-USDT vs Bybit BTC spot, daily USD/KRW. / 업비트 BTC·USDT 원화 vs 바이빗 BTC 현물, 일별 환율.
- Total premium P ranged -4.2% to 3.78%, median 0.34%, 5th-95th percentile -1.75% to 2.02%. / 총 김프 범위, 중앙값, 5~95% 구간.
- Share of hours: +1% or higher 27.8%, between -1% and +1% 53.7%, -1% or lower 18.5%. / 구간별 시간 비율.
- P and the USDT premium pT are almost identical (correlation 1.0); the coin-specific part pc stays within about +/-0.1% (BTC, ETH, XRP all alike). So the tool only needs to watch the USDT premium, not individual coins. / 총 김프는 거의 USDT 김프이고 코인 고유 차이는 ±0.1% 안팎이므로 코인별 비교는 필요 없음.

## Backtest (BTC, 30-day max hold) / 백테스트
| Method | Trades | Per week | Win | Mean | PF | Cumulative | Max DD | First / second half |
|---|---|---|---|---|---|---|---|---|
| Swap holding · enter at +1% or higher, exit at +0.5% or lower | 29 | 0.56 | 79% | +0.50% | 12.1 | +15.50% | 0.5% | +0.48 / +0.54% |
| Reverse-premium hedge · enter at −1.5% or lower, exit at −0.5% | 14 | 0.27 | 71% | +0.52% | 5.3 | +7.50% | 1% | +1.20 / +0.25% |
| Hold domestic USDT · enter at −1% or lower, exit at −0.5% | 25 | 0.48 | 72% | +0.34% | 3.2 | +8.70% | 1.9% | +0.69 / +0.06% |
| Coin round trip · enter at −1.5% or lower, exit at −1% | 21 | 0.4 | 57% | +0.41% | 2.2 | +8.80% | 2.6% | +1.33 / +0.12% |

- Thresholds were picked from 129 combinations where both halves of the year were positive: selected after the fact. / 129개 조합 중 앞뒤 반기 모두 양수인 기준을 골랐으므로 사후 선택.
- Swap holding needs coins you already hold; it is the only method whose two halves match. / 재고 교체는 코인을 이미 갖고 있어야 하며 앞뒤 반기가 비슷한 유일한 방식.
- Buying on reverse premium (hedge, USDT hold, coin trip) earned less in the second half. / 역프 매수형은 후반기에 약해짐.
- Expect 0.3 to 0.6 opportunities per week and about 0.3% to 0.5% per trade. / 주당 0.3~0.6회, 거래당 0.3~0.5%.

## Tool design: Lite and Pro / 툴 설계
### Lite (beginner) / Lite (초보자)
- One line: "USDT premium +1.3%, higher than 88% of the past year" plus a traffic light (green / yellow / red). / 한 줄 상태와 신호등.
- One recommended action at a time, with a simple reason, an expected result for 1,000,000 KRW (after fees), and a "what can break it" line. / 한 번에 한 가지 추천, 100만 원 기준 예상 결과, 깨지는 조건 한 줄.
- Rules: premium +1% or higher and you hold coins: consider swapping holdings (exit near +0.5%). Premium -1.5% or lower: consider a reverse-premium hedge (exit near -0.5%). Otherwise wait. / 규칙.
- Plain words only; terms explained in a tap. No order buttons. / 쉬운 말만 쓰고 주문 버튼 없음.

### Pro (advanced) / Pro (고수)
- Full readout: P, pT, pc, USD/KRW, funding rate, percentile, 24h change. / 전체 지표.
- All four methods side by side with net expected return after editable fees and slippage. / 4가지 방식을 수수료·슬리피지 입력값으로 비교.
- Round-trip condition calculator: (1 + p2) / (1 + p1) > (F1 x U1) / (F2 x U2). / 왕복 조건 계산기.
- Adjustable entry and exit thresholds with the 1-year backtest result for those values. / 진입·청산 기준을 조절하면 1년 백테스트 결과 표시.
- Hedge details: funding paid or received, basis, margin warnings. / 헤지 세부(펀딩, 베이시스, 증거금).

## Limitations / 한계
- Transfer time, withdrawal limits, KRW-to-USD routes and fees are not modeled. Method 1A (buy abroad, sell at home) is excluded because the KRW return path is unknown. / 송금 시간·한도·환수 경로는 미반영, 1A는 제외.
- Fees are assumptions (USDT hold 0.15%, coin trip 0.40%, hedge and swap 0.25% round trip); no slippage; hourly closes; daily FX. / 수수료는 가정값, 슬리피지 제외, 시간봉 종가, 일별 환율.
- 21 to 29 trades per method: wide uncertainty. / 거래 수가 적어 불확실성이 큼.
- Legal, tax and exchange rules are not judged here. / 법·세금·거래소 규정은 판단하지 않음.
- Not investment advice; no orders are placed. / 투자 권유 아님.

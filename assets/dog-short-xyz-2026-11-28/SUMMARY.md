# Dog: altcoin short XYZ tag backtest / 알트코인 숏 XYZ 태그 백테스트

## Scope / 범위
- Universe / 대상: Bybit USDT perpetuals, 839 symbols, hourly candles, 2026-08-21 to 2026-11-20 (about 100 days). / Bybit USDT 선물 839종목 1시간봉, 약 100일.
- Entry / 진입: short at the next hourly open after the signal; the same symbol is counted once per 24h. / 신호 다음 정시 시가 숏, 같은 코인은 24시간에 1번만 집계.
- Exit / 청산: stop +20%, target -30%, or 72h close, whichever comes first. A no-stop 72h hold is shown for comparison. / 손절 +20%, 익절 -30%, 72시간 경과 조건 중 가장 먼저 충족되는 조건에 따라 청산합니다. 비교용으로 손절 없는 72시간 보유도 표시.
- Sizing / 비중: 10% of equity per trade, 0.12% round-trip fee. / 거래당 자본 10%, 왕복 수수료 0.12%.
- Not modelled / 미반영: slippage, funding, order-book impact, liquidation, delisted symbols. / 슬리피지, 펀딩비, 호가창에 미치는 시장 충격, 강제 청산 및 상장폐지 종목.

## Tags / 태그
- X: 24h gain at least +30% and still within 10% of the 7-day high. / 24시간 상승률이 +30% 이상이며 현재 가격이 7일 고점의 10% 이내에 위치한 경우.
- Y: close at least 7% below the highest high of the prior 6 hours. / 종가의 직전 6시간 최고가 대비 수익률이 -7% 이하인 경우.
- Z: prior-24h quote volume at least 2x the 24h before it. / 직전 24시간 거래대금이 그전 24시간의 2배 이상.

## Results (SL20 / TP30 / 72h) / 결과
| Combo | Trades | Per week | Win | Mean trade | PF | First 60% -> last 40% |
|---|---|---|---|---|---|---|
| XYZ | 53 | 3.7 | 77% | +9.95% | 3.19 | +8.45% → +12.42% |
| XY | 13 | 0.9 | 31% | -7.19% | 0.48 | -7.01% → -7.60% |
| XZ | 160 | 11.2 | 52% | +0.28% | 1.03 | -1.63% → +3.38% |
| YZ | 76 | 5.3 | 57% | +1.84% | 1.22 | +5.19% → -3.01% |

- XYZ cumulative at 10% per trade: +52.72% (max drawdown 4.0%). Hold 72h without a stop: +68.71%, but the worst trade was -73%, which means liquidation risk with leverage. / XYZ 누적 +52.72%, 최대 낙폭 4.0%. 손절 없는 72시간 보유는 +68.71%이지만 손실이 가장 큰 거래의 수익률은 -73%로, 레버리지 사용 시 강제 청산 위험이 있습니다.
- Only the three-tag overlap was positive in both halves of the period. / 앞뒤 구간 모두 양수인 것은 3태그 겹침뿐.
- XYZ signals per week over 14 weeks: 3, 5, 4, 5, 7, 5, 3, 3, 2, 8, 3, 1, 3, 1 (mean 3.7, longest gap 6.6 days). / 14주간의 주별 신호 수.

## Earlier context / 이전 분석
On 746 parsed posts of a public Telegram channel (326 events with full 72h data), 24h surge plus a pullback gave a +21% mean with a 72h hold and no stop. On all Bybit symbols the same idea gave +7% to +13%, so the small-sample figure was optimistic. / 공개 텔레그램 채널의 표본에서는 평균 수익률이 +21%였지만, Bybit 전체 종목에 동일한 전략을 적용한 결과 +7~13%로 낮아졌습니다. 소규모 표본의 성과가 낙관적이었음을 보여 줍니다.

## Limitations / 한계
- 455 combinations were tested and the best was selected afterward: overfitting risk. A first-60% / last-40% split was checked, but forward data is needed. / 455개 조합 중 사후 선택, 앞으로의 데이터로 재검증 필요.
- About 53 trades over one market regime. / 약 3개월, 53건, 단일 시장 국면.
- Live site (Dog tab) uses Binance data and symbols with at least 3M USD daily turnover, so signals differ slightly from this Bybit study. / 사이트의 Dog 탭은 Binance 데이터를 쓰므로 신호가 조금 다를 수 있음.
- Not investment advice; no orders are placed. / 투자 권유가 아니며 주문은 하지 않습니다.

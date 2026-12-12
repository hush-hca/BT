# Top 3 strategies, 12h Donchian + relative strength + BTC gate — Bybit re-run (2026-12-09)

**Simulated backtest. Not investment advice. No real orders were placed.**
All three share one signal and differ only in size, leverage and exit. Use one, not all three.

## 요약 (KO)
- 같은 신호(12시간봉 종가 기준 돈치안 60 돌파 + 7일 상대강도 상위 4 + BTC 1시간 EMA2000 게이트)를 세 가지 포지션 규모 및 청산 방식으로 Bybit 데이터를 사용해 백테스트를 다시 실행했습니다. 기간 2020-11-20 ~ 2026-12-08, 11개 코인(상장 시점부터 편입, 11개 전부는 2021-10-15부터).
- **원문 명세의 수치를 재현하지 못했습니다.** ①은 원문 월평균 +24.4%·MDD -38.4%·PF 5.44인데 이번 재현은 월평균 +4.3%·MDD -68.7%·PF 1.67입니다.
- ①②의 승률은 8%입니다. 피라미딩으로 추가 진입한 포지션이 수익 보호 가격(+1%)에서 청산될 경우 추가 진입분에서는 손실이 발생하므로, 이익은 최대 보유 기간인 14일에 도달한 소수의 거래에서 나옵니다. ①의 수익이 가장 큰 거래 5건가 전체 이익의 98%입니다.
- 결과는 “수익 보호 손절선은 수익률 +3%에 도달한 다음 봉부터 적용”이라는 가정에 크게 의존합니다. 동일한 12시간봉 내에서 수익 보호 손절선을 즉시 적용하면 ①②는 사실상 전액 손실입니다(아래 민감도 분석 참조).
- 비교 기간·거래소가 원문과 다릅니다(원문: Binance 2017~, 여기: Bybit 2020-11~). 파라미터는 원문 연구에서 동일한 데이터를 사용해 선택한 값입니다. 펀딩비·슬리피지·실제 체결 순서는 반영하지 않았습니다.

## Summary (EN)
- The same signal (12h close-based Donchian-60 breakout + top-4 7-day relative strength + BTC 1h EMA2000 gate) was re-run on Bybit data with three sizing/exit designs, 2020-11-20 to 2026-12-08, 11 coins added as they listed (all 11 from 2021-10-15).
- **The original spec's numbers were not reproduced.** For design 1 the spec says +24.4% mean month, -38.4% max drawdown, PF 5.44. This re-run gives +4.3%, -68.7% and 1.67.
- Designs 1 and 2 win only 8% of trades: a pyramid unit added at +3% loses money when the lock exit (+1%) hits, so profits come from a few trades that run to the 14-day limit. The top 5 trades of design 1 are 98% of its total profit.
- Results depend heavily on the assumption that the +1% lock stop applies from the bar after the +3% touch. If it can fire inside the same 12h bar, designs 1 and 2 lose almost everything (sensitivity below).
- Exchange and period differ from the spec (spec: Binance from 2017, here: Bybit from 2020-11). Parameters were picked by the spec's author on the same history. Funding, slippage and real fill order are not modeled.

## Results, 2020-11-20 to 2026-12-08 (start $1,000, margin sized on realized equity, fees 0.1% per side x leverage)
| Design | Final multiple | Mean month | Median month | Worst month | Max DD (mark-to-market) | Sharpe (daily) | Trades | Win rate | PF | Trades/week | Mean month 2025-26 | Max DD 2025-26 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ① Aggressive | x6.47 (+547%) | +4.3% | +0.0% | -19.4% | -68.7% | 0.83 | 564 | 7.8% | 1.67 | 1.79 | +3.2% | -25.0% |
| ② Medium | x2.948 (+195%) | +1.9% | +0.0% | -9.5% | -40.1% | 0.79 | 564 | 7.8% | 1.69 | 1.79 | +1.5% | -12.4% |
| ③ Conservative | x1.332 (+33%) | +0.4% | +0.0% | -4.1% | -23.0% | 0.51 | 564 | 40.4% | 1.32 | 1.79 | +0.5% | -5.4% |

## All 11 coins listed only (2021-10-15 to 2026-12-08)
- ① Aggressive: x5.604, mean month +4.5%, max DD -56.7%, 444 trades, win 8.8%, PF 1.75
- ② Medium: x2.643, mean month +2.0%, max DD -31.7%, 444 trades, win 8.8%, PF 1.8
- ③ Conservative: x1.349, mean month +0.5%, max DD -15.4%, 444 trades, win 42.8%, PF 1.43

## Calendar-year returns (%)
| Year | ① | ② | ③ |
|---|---|---|---|
| 2020 (from 11-20) | 35.4 | 17.2 | 5.1 |
| 2021 | -36.1 | -16.4 | -9.9 |
| 2022 | -14.3 | -7 | -3.5 |
| 2023 | 127.8 | 56.9 | 14.5 |
| 2024 | 95.9 | 47.1 | 11.7 |
| 2025 | 83.7 | 35.7 | 11.7 |
| 2026 (to 12-08) | 6.4 | 3.4 | 2.1 |

## Sensitivity (full period, final multiple of start equity)
| Design | Base | Fees doubled (0.2%/side x lev) | +1% lock stop can hit inside the +3% touch bar |
|---|---|---|---|
| ① Aggressive | x6.47 | x3.941 (max DD -75.4%) | x0 (max DD -100.0%) |
| ② Medium | x2.948 | x2.333 (max DD -46.4%) | x0.026 (max DD -97.4%) |
| ③ Conservative | x1.332 | x1.192 (max DD -26.9%) | x0.218 (max DD -78.3%) |

## Exit mix (full period, per position)
- ① stop 317, lock 202, 14-day time 45
- ② stop 317, lock 202, 14-day time 45
- ③ stop 317, lock 202, 14-day time 45

## Rules as implemented
- Universe: BTC ETH BNB SOL XRP DOGE ADA AVAX LINK LTC TRX USDT perpetuals; 12h bars at 00:00 and 12:00 UTC (09:00 and 21:00 KST), built from Bybit 1h candles.
- Gate: BTC 1h close above EMA(2000) of 1h closes, read at the 12h bar close. Gate down = no new longs; open positions are kept.
- Rank: 7-day return = 14 bars of 12h. Top 4 of the coins that have data.
- Signal: 12h close above the highest close of the previous 60 bars, in the top 4, gate up. Enter at the next bar's open on the first bar the signal turns on. After a lock exit, re-enter at the next open if the signal is still on. After a stop or a time exit, wait for a new signal.
- Max 4 positions, one per coin, ties by relative-strength rank.
- Stop -3% from entry (stop-market; a gap through the stop fills at the open). If both the -3% stop and the +3% touch fall in the same bar, the stop is assumed first.
- At +3% touch: stop moves to +1%, effective from the next bar. Designs 1 and 2 add one more unit of the same size at +3%.
- Max hold 14 days (28 bars), exit at close.
- Margin per unit: 11% (design 1) or 5% (designs 2, 3) of realized equity at entry. Leverage 3x, 3x, 2x. Loss per unit is capped at its margin.
- Fees: 0.1% of notional per side. Funding, slippage, liquidation engine, exchange downtime: not modeled.

## What is not verified
- Whether the original spec's numbers come from a different within-bar order, a different pyramid definition, or Binance-only history was not tested.
- No out-of-sample test beyond the period shown. Parameters were not re-optimized here.
- Paper trading of these three designs has zero trades so far.

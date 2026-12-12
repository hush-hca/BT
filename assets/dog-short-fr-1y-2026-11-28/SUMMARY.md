# Dog: short XYZ + funding (F), 1-year backtest / 숏 XYZ + 펀딩비(F) 1년 백테스트

## Scope / 범위
- Period / 기간: 2025-11-28 ~ 2026-11-25 (51.7 weeks). Bybit USDT perpetuals, about 830 symbols, hourly candles and funding history. / Bybit USDT 무기한 선물 약 830종목, 1시간봉과 펀딩 이력.
- Only symbols with a 30%+ two-day swing were scanned hour by hour (632 of 834). Signals within 24h of the same symbol are counted once. / 이틀 사이 30% 이상 움직인 종목만 1시간봉으로 검사.
- Entry / 진입: short at the next hourly open. Exit / 청산: stop +20%, target -30%, or 72h close. 10% of equity per trade, 0.12% fee. / 다음 정시 시가 숏, 손절 +20%, 익절 -30%, 72시간 만기.
- Funding / 펀딩: last funding rate before entry (1bp = 0.01%). F = below +1bp (not hot). F- = at or below -3bp. hot = +1bp or higher. 2025-11-28~12-02 has no funding data and is excluded from F rows. / 진입 직전 펀딩비.

## Results / 결과
| Combo | Trades | Per week | Win | Mean | PF | Year thirds | Max DD |
|---|---|---|---|---|---|---|---|
| XYZ (펀딩 조건 없음) | 119 | 2.3 | 67% | +6.7% | 2.04 | +8.0 / +7.5 / +4.9 | 9.2% |
| XYZ + F (펀딩 +0.01% 미만) | 67 | 1.3 | 67% | +6.2% | 1.99 | -5.6 / +6.7 / +7.6 | 7.8% |
| XYZ + 펀딩 과열 (+0.01% 이상) | 17 | 0.3 | 53% | +0.2% | 1.02 | +0.0 / +5.9 / -4.9 | 7.4% |
| YZ (펀딩 조건 없음) | 721 | 13.9 | 59% | +2.2% | 1.29 | +1.5 / +2.2 / +2.8 | 40.8% |
| YZ + F− (펀딩 −0.03% 이하) | 187 | 3.6 | 64% | +4.0% | 1.58 | +4.2 / +4.1 / +3.7 | 16.8% |
| YZ + 펀딩 과열 (+0.01% 이상) | 87 | 1.7 | 56% | -0.5% | 0.94 | -1.0 / -3.8 / +4.0 | 28.5% |
| 권장 조건 조합: XYZ+F 또는 YZ+F− | 220 | 4.3 | 65% | +4.5% | 1.68 | +2.8 / +4.3 / +5.1 | 15.5% |

## Reading / 해석
- XYZ alone stayed positive in all three parts of the year (+8.0 / +7.5 / +4.9). Adding a funding filter did not make it better (+6.2 with F). / XYZ는 펀딩 조건 없이도 1년을 나눈 세 구간에서 모두 양의 수익률을 기록했습니다. F를 더해도 개선되지 않음.
- Hot funding (+0.01% or higher) removes the edge: XYZ +0.2% (17 trades), YZ -0.5% (87 trades). So hot funding is a filter-out condition, not a signal. / 펀딩 과열 구간에서는 XYZ와 YZ의 수익 우위가 크게 약화되어 '제외 조건'으로 쓰는 편이 맞음.
- YZ is weak alone (+2.2%, drawdown 40.8%) but with funding at or below -0.03% it reaches +4.0% (187 trades, all three parts positive). / YZ는 단독으로는 약하지만 펀딩이 -0.03% 이하일 때만 쓸 만함.
- The suggested set (XYZ+F or YZ+F-) gives about 4.3 signals a week; 32 of 51 weeks had 3 or more. / 권장 조건 조합은 주당 약 4.3개, 51주 중 32주가 3개 이상.
- This is the opposite of the earlier small-sample Telegram view that hot funding is good for shorts. / 이전 텔레그램 표본(FR 과열이 숏에 유리)과 반대 결과.

## Funding payments / 펀딩비 지급 및 수취
Mean trade above does not include funding paid or received. If entry funding lasted the full 72h (an upper bound, 9 periods): XYZ +2.13%, XYZ+F +2.46%, YZ+F- -1.83%, suggested set -0.4%. Negative funding means a short pays, so YZ+F- can turn negative after funding. / 위의 평균 수익률에는 펀딩비 지급 및 수취 금액이 포함되지 않았습니다. 진입 펀딩이 72시간 유지된다고 가정한 상한 기준으로 YZ+F−는 음수가 될 수 있음.

## Limitations / 한계
- Cutoffs (+30%, -7%, 2x, ±bp) were chosen after looking at the data; about 600 combinations were looked at across the work. Needs forward data. / 기준값을 사후에 골랐고 앞으로의 데이터로 재검증 필요.
- No slippage, order-book impact, liquidation, or delistings; extreme trades such as -277% under a no-stop hold would be liquidated with leverage. / 슬리피지, 호가창에 미치는 시장 충격, 강제 청산 및 상장폐지는 반영하지 않았습니다.
- Bybit data. The Dog tab on the site uses Binance. / 사이트 Dog 탭은 Binance 기준이라 신호가 조금 다를 수 있음.
- Not investment advice; no orders are placed. / 투자 권유가 아니며 실제 주문은 실행하지 않습니다.

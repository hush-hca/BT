# Cat3: qualified fixed-policy diagnostics

## Scope

This package intentionally contains **only** the 12 Cat3 B-filter fixed policies that met the frozen full-period point-estimate gate: positive return, positive mean trade, at least 20 trades, required failure-rate improvement, and no higher stagnant-loss rate than the control.

It excludes failed, negative, and merely positive-but-not-qualified tests. These policies were identified after the full outer period was observed, so they are diagnostic results and **not** retrospectively deployable winners or prospective evidence.

## Common protocol

- Signal cohort: Cat3 fresh breakouts across Binance USD-M futures contracts.
- Outer history: 2023-07-01 to 2026-10-13, hourly next-open execution.
- Portfolio: up to 10 concurrent positions; 10% of current equity per entry; no leverage.
- Friction: 0.20% round-trip fee/slippage, split on entry and exit.
- Not modelled: historical funding, order-book impact, fill latency, and intrahour drawdown extremes.
- B filter: lowest training quintile of 7-day BTC-relative log return through the completed signal candle.
- Ranking: shortlist ranks the original shortlist before applying B; filterfirst applies B before ranking.

## Included fixed policies

| Policy | Trades | Net return | Max DD | Mean trade | Win rate | PF | Exposure |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| B-hold48-shortlist | 539 | +55.18% | 31.23% | +0.96% | 49.17% | 1.37 | 8.98% |
| B-hold48-filterfirst | 631 | +67.27% | 37.28% | +0.97% | 48.81% | 1.39 | 10.49% |
| B-fixed5-shortlist | 559 | +32.36% | 24.82% | +0.62% | 42.93% | 1.25 | 7.13% |
| B-fixed5-filterfirst | 651 | +42.60% | 27.15% | +0.66% | 43.63% | 1.28 | 8.49% |
| B-atr2-shortlist | 567 | +10.18% | 28.99% | +0.29% | 38.45% | 1.11 | 6.43% |
| B-atr2-filterfirst | 661 | +18.09% | 30.54% | +0.36% | 39.64% | 1.15 | 7.63% |
| B-atr3-shortlist | 551 | +29.75% | 32.77% | +0.62% | 44.65% | 1.22 | 7.72% |
| B-atr3-filterfirst | 650 | +35.12% | 34.80% | +0.60% | 44.46% | 1.23 | 9.09% |
| B-structure-shortlist | 581 | +31.39% | 23.14% | +0.58% | 35.97% | 1.26 | 5.85% |
| B-structure-filterfirst | 685 | +50.75% | 25.17% | +0.70% | 37.37% | 1.34 | 7.07% |
| B-stalled-shortlist | 583 | +10.49% | 29.64% | +0.27% | 36.54% | 1.11 | 6.42% |
| B-stalled-filterfirst | 679 | +19.99% | 32.15% | +0.37% | 37.85% | 1.16 | 7.70% |

Each packaged trades CSV file is the complete executed-trade ledger for its named policy.

## 연복리 수익률 / CAGR

실행 원장의 시작 자본과 종료 잔액 기준입니다. 각 정책은 별도 계좌이며 합산하지 않습니다.
Based on each executed ledger’s initial capital and terminal equity. Policies are separate; no combined CAGR.

| 모형 / Model | 경과 기간(UTC) / Elapsed window | CAGR |
|---|---|---:|
| B-atr2-filterfirst / B-atr2-filterfirst | 2023-07-01 → 2026-10-13 | +5.19% |
| B-atr2-shortlist / B-atr2-shortlist | 2023-07-01 → 2026-10-13 | +3.00% |
| B-atr3-filterfirst / B-atr3-filterfirst | 2023-07-01 → 2026-10-13 | +9.59% |
| B-atr3-shortlist / B-atr3-shortlist | 2023-07-01 → 2026-10-13 | +8.25% |
| B-fixed5-filterfirst / B-fixed5-filterfirst | 2023-07-01 → 2026-10-13 | +11.41% |
| B-fixed5-shortlist / B-fixed5-shortlist | 2023-07-01 → 2026-10-13 | +8.91% |
| B-hold48-filterfirst / B-hold48-filterfirst | 2023-07-01 → 2026-10-13 | +16.95% |
| B-hold48-shortlist / B-hold48-shortlist | 2023-07-01 → 2026-10-13 | +14.31% |
| B-stalled-filterfirst / B-stalled-filterfirst | 2023-07-01 → 2026-10-13 | +5.70% |
| B-stalled-shortlist / B-stalled-shortlist | 2023-07-01 → 2026-10-13 | +3.08% |
| B-structure-filterfirst / B-structure-filterfirst | 2023-07-01 → 2026-10-13 | +13.31% |
| B-structure-shortlist / B-structure-shortlist | 2023-07-01 → 2026-10-13 | +8.66% |

계산: (종료 잔액 ÷ 시작 잔액)^(365.2425 ÷ 경과일) − 1. 종료값은 마지막 봉의 평가 또는 출금 없는 모형의 종료 잔액입니다. 실제 수익률이 아닙니다.

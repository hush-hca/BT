# BTC 베타 헤지 급락 반등 / BTC beta-hedged residual reversal

## 같은 자본의 두 계좌 / Matched-capital comparison

같은 100,000 USDT로 시작해 알트 진입·청산 시각과 수량을 1,711건 모두 맞췄습니다. 차이는 베타 기준 BTC 순숏의 유무입니다. 기본 비용에서 무헤지 CAGR +10.44%, BTC 헤지 +7.38%였고, 15분 최대낙폭은 각각 -6.84%, -7.01%였습니다. 거래비용을 두 배로 하면 CAGR +8.34% 대 +3.17%, 최대낙폭 -6.83% 대 -9.51%였습니다. 이 표본에서는 BTC 헤지가 수익이나 최대낙폭을 개선하지 못했습니다. 2026년 1~11월은 재사용 비교구간이며, 미사용 표본이나 실제 주문 검증은 없습니다.

Both accounts started with 100,000 USDT and matched the timing and quantities of all 1,711 alt trades. The difference is the beta-sized net BTC short. At base costs, CAGR was +10.44% without and +7.38% with the hedge; 15-minute maximum drawdowns were -6.84% and -7.01%. At doubled costs, CAGR was +8.34% vs +3.17% and drawdown -6.83% vs -9.51%. The hedge did not improve return or maximum drawdown in this sample. January to November 2026 is a reused comparison window, not an untouched holdout. No live orders were tested.

![무헤지와 BTC 헤지의 기본 비용 순자산 비교](nav-hedge-comparison.png)

| 시나리오 / Scenario | 종료 NAV (USDT) | CAGR | 15분 MDD | 최악월 | 2026년 1~11월 누적 | 비용 (USDT) | 펀딩 순지출 (USDT; 음수는 수취) |
|---|---:|---:|---:|---:|---:|---:|---:|
| 무헤지 · 기본 비용 | 198,707.58 | +10.44% | -6.84% | -1.88% | +3.07% | 16,244.16 | +795.41 |
| BTC 헤지 · 기본 비용 | 163,663.10 | +7.38% | -7.01% | -3.59% | +1.52% | 39,415.26 | -4,203.49 |
| 무헤지 · 비용 2배 | 174,031.63 | +8.34% | -6.83% | -1.95% | +1.75% | 28,188.76 | +807.07 |
| BTC 헤지 · 비용 2배 | 124,089.76 | +3.17% | -9.51% | -4.14% | -1.57% | 68,185.08 | -3,689.73 |

2020-01-01 00:00부터 2026-12-01 00:00 직전까지 UTC 2,526일입니다. 외부 입출금 없이 시작·종료 NAV를 기준으로 365.2425일로 연환산했습니다. 월 수익률은 월말 NAV 기준이며, 15분 평가 NAV로 MDD를 계산했습니다. 곡선은 기본 비용의 일별 마감값입니다.

기본 거래비용은 양쪽 종목 모두 각 매수·매도 체결 명목의 0.10%, 비용 2배는 0.20%입니다. 이미 보유 중인 알트 포지션들이 요구하는 BTC 숏을 합쳐 순수량 변화만 거래했습니다. 기본 비용에서 BTC 순매매 3,102회에 23,171.10 USDT의 거래비용이 추가됐고, BTC 펀딩으로 4,998.90 USDT를 받아 일부 상쇄했습니다. BTC 헤지 계좌의 15분 마감 총명목 최고치는 NAV의 33.25%(비용 두 배 33.25%)였습니다. 알트 명목을 동일하게 유지한 비교이므로 두 계좌의 총명목은 같지 않습니다.

[Binance USD-M 공개 기록](https://data.binance.vision/)의 15분봉 시가·종가로 모형 체결을 정했습니다. 가용 자본과 동시 보유 한도를 두 계좌에 함께 적용하고, 한쪽만 가능한 진입은 양쪽에서 건너뛰었습니다. 상장 전에는 진입하지 않았으며, ICP는 초기 펀딩 기록이 불완전해 두 계좌 모두 제외했습니다(알트 후보 28종과 헤지용 BTC). 청산 예정 봉이 누락되면 양쪽 가격이 관측된 다음 봉으로 미뤘습니다. 실제 펀딩비율을 그 시각 직전 포지션과 마크 가격에 적용했습니다. 거래소 정산 호가 대신 15분 마크 시가를 사용하고, 모형상 보유 포지션의 정산 이벤트 중 14건은 해당 시각 마크가 없어 직전 마크를 사용했습니다. 정각 신규 진입에 펀딩을 적용하는 대안에서도 CAGR 차이는 각 계좌 0.003%p 미만이었습니다. 큰 초기 수익 점프의 일부는 DOGE에서 발생했습니다. DOGE를 양쪽에서 제외해 다시 돌린 결과 기본 비용 CAGR은 무헤지 +7.58%·헤지 +4.58%, MDD는 -6.68%·-6.53%로 헤지의 작은 낙폭 개선이 나타났습니다. 비용 2배에서는 CAGR +5.67%·+0.59%, MDD -6.54%·-10.20%로 무헤지가 앞섰습니다. 모든 포지션은 기간 내 닫혔습니다.

현재 선정된 종목을 과거로 소급해 생존 편향 가능성이 있습니다. 2026년 12월에는 동일 수준의 펀딩 입력을 확보하지 못해 제외했습니다. 과거 봉에는 실시간 스프레드·시장충격·부분 체결·강제청산 정보가 없어 모델에서 각각 재현하지 못했습니다. 별도 계산으로 두 비용 시나리오의 모든 15분 NAV를 대조했습니다. ChatGPT의 Python 산술 검산에서 네 CAGR 및 두 쌍의 최종 NAV·거래비용·펀딩 차액을 확인했습니다. 익명화한 입력값의 산술만 확인했으며 백테스트를 재실행하거나 실체결을 검증한 것은 아닙니다.

## 최초 실험: 독립 거래 집계 / Original study: independent trades

알트코인이 과거 BTC와의 수익률 관계로 설명할 수 있는 하락 폭보다 더 크게 하락했을 때 알트코인 롱 포지션과 BTC 숏 포지션을 동시에 보유하는 반등 규칙입니다. 두 포지션의 크기를 과거 수익률 관계로 정하고 두 포지션의 총 명목 금액을 고정합니다.

기본 비용과 펀딩 근사 반영 후 월평균 +0.898%, 중앙값 +0.201%, 최악월 -1.94%. 같은 종목·UTC 진입월·체결 수를 맞춘 무작위 진입 대조군 16회의 월평균 수익률 중앙값 +0.081%(범위 -0.011%~+0.209%)였지만, 진입 가격 조건이나 노출까지 맞춘 것은 아닙니다. 2026년 1~11월 비교구간은 +0.152%/월, 비용 두 배는 전체 +0.650%/월이나 2026년은 -0.016%/월입니다. 전체 기간 중 진입이 발생한 날짜의 비율은 41.01%로 매일 거래하지 않았으며 기존 Top3를 넘지 못했습니다. 동일한 데이터를 사용해 100개 설정 중에서 사후 선택한 후보이며, 미사용 표본이나 실주문 검증은 없습니다.

2020년 1월~2026년 11월, 83개월. 고정 분모를 구성하는 30개 자본 배분 단위 중 BTC에 해당하는 몫은 현금으로 유지했습니다. 양쪽 매매에 총명목 대비 왕복 0.20%를 적용했습니다. 기록된 펀딩비율을 진입 시점의 명목 금액에 적용해 펀딩 손익을 근사했습니다. 이 최초 실험은 공용 계좌의 평가손익을 계산하지 않았으므로 계좌 CAGR은 N/A입니다. ChatGPT는 익명화된 후보 및 대조군 원장의 산술적 정합성만 검산했습니다.

The model buys an altcoin that falls substantially more than its past relationship with BTC suggests and shorts BTC at the same time. It sizes the two legs from their historical relationship while keeping gross notional fixed.

After modeled costs and approximate funding: +0.898% mean per month, +0.201% median, and -1.94% worst month. Across 16 random-entry controls matched by asset, UTC entry month and trade count, the median monthly mean was +0.081% (range -0.011% to +0.209%). Price triggers and exposures were not matched. The reused January to November 2026 window averaged +0.152% per month. At doubled costs the full mean was +0.650%, but the 2026 window was -0.016%. Entries occurred on 41.01% of dates. This result did not replace the Top 3. Selected on the same history from 100 settings; no unseen-sample or live test.

January 2020 to November 2026, 83 months. The fixed denominator is 30 sleeves, with the BTC sleeve kept in cash. Base friction is 0.20% round trip on gross leg notional. Recorded funding rates were applied to entry notional as an approximation. The original study does not estimate marked account equity, so its account CAGR is N/A. ChatGPT checked arithmetic on anonymized candidate and control ledgers only.

설정값과 원시 자료는 공개하지 않습니다. 투자 권유가 아닙니다.

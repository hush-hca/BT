# BTC 베타 헤지 급락 반등 / BTC beta-hedged residual reversal

알트코인이 과거 BTC와의 수익률 관계로 설명할 수 있는 하락 폭보다 더 크게 하락했을 때 알트코인 롱 포지션과 BTC 숏 포지션을 동시에 보유하는 반등 규칙입니다. 두 포지션의 크기를 과거 수익률 관계로 정하고 두 포지션의 총 명목 금액을 고정합니다.

기본 비용과 펀딩 근사 반영 후 월평균 +0.898%, 중앙값 +0.201%, 최악월 -1.94%. 같은 종목·UTC 진입월·체결 수를 맞춘 무작위 진입 대조군 16회의 월평균 수익률 중앙값 +0.081%(범위 -0.011%~+0.209%)였지만, 진입 가격 조건이나 노출까지 맞춘 것은 아닙니다. 2026년 1~11월 비교구간은 +0.152%/월, 비용 두 배는 전체 +0.650%/월이나 2026년은 -0.016%/월입니다. 전체 기간 중 진입이 발생한 날짜의 비율은 41.01%로 매일 거래하지 않았으며 기존 Top3를 넘지 못했습니다. 동일한 데이터를 사용해 100개 설정 중에서 사후 선택한 후보이며, 미사용 표본이나 실주문 검증은 없습니다.

2020년 1월~2026년 11월, 83개월. 고정 분모를 구성하는 30개 자본 배분 단위 중 BTC에 해당하는 몫은 현금으로 유지했습니다. 양쪽 매매에 총명목 대비 왕복 0.20%를 적용했습니다. 기록된 펀딩비율을 진입 시점의 명목 금액에 적용해 펀딩 손익을 근사했습니다. 마크 가격을 기준으로 한 펀딩비 정산, 강제 청산, 공동 BTC 헤지 포지션의 운용은 검증하지 않았습니다. ChatGPT는 익명화된 후보 및 대조군 원장의 산술적 정합성만 검산했습니다.

The model buys an altcoin that falls substantially more than its past relationship with BTC suggests and shorts BTC at the same time. It sizes the two legs from their historical relationship while keeping gross notional fixed.

After modeled costs and approximate funding: +0.898% mean per month, +0.201% median, and -1.94% worst month. Across 16 random-entry controls matched by asset, UTC entry month and trade count, the median monthly mean was +0.081% (range -0.011% to +0.209%). Price triggers and exposures were not matched. The reused January to November 2026 window averaged +0.152% per month. At doubled costs the full mean was +0.650%, but the 2026 window was -0.016%. Entries occurred on 41.01% of dates. This result did not replace the Top 3. Selected on the same history from 100 settings; no unseen-sample or live test.

January 2020 to November 2026, 83 months. The fixed denominator is 30 sleeves, with the BTC sleeve kept in cash. Base friction is 0.20% round trip on gross leg notional. Recorded funding rates were applied to entry notional as an approximation. Mark-price funding, liquidation and operation of the shared BTC hedge were not verified. ChatGPT checked arithmetic on anonymized candidate and control ledgers only.

설정값과 원시 자료는 공개하지 않습니다. 투자 권유가 아닙니다.

## 연복리 수익률 / CAGR

**계좌 CAGR / Account CAGR: N/A.**
BTC 헤지 쌍의 개별 슬리브 집계로, 공용 BTC 헤지 계좌의 평가 NAV는 검증하지 않았습니다.
Individual hedge sleeves only. No validated marked NAV for an account with a shared BTC hedge.

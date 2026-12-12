# BTC 베타 헤지 급락 반등 / BTC beta-hedged residual reversal

알트코인이 BTC 움직임으로 설명되는 범위보다 크게 하락했을 때 알트 롱과 BTC 숏을 함께 잡는 반등 규칙입니다. 두 포지션 크기를 과거 수익률 관계로 정하고 총 명목을 고정합니다.

기본 비용과 펀딩 근사 반영 후 월평균 +0.898%, 중앙값 +0.201%, 최악월 -1.94%. 같은 종목·UTC 진입월·체결 수를 맞춘 무작위 기준 16회의 월평균 중앙값 +0.081%(범위 -0.011%~+0.209%)였지만, 진입 가격 조건이나 노출까지 맞춘 것은 아닙니다. 2026년 1~11월 비교구간은 +0.152%/월, 비용 두 배는 전체 +0.650%/월이나 2026년은 -0.016%/월입니다. 진입일 41.01%로 매일 거래하지 않았으며 기존 Top3를 넘지 못했습니다. 100개 설정 중 같은 자료로 골라 기록한 후보이며, 미사용 표본이나 실주문 검증은 없습니다.

2020년 1월~2026년 11월, 83개월. 고정 분모 30개 중 BTC 자체 몫은 현금 처리했습니다. 양쪽 매매에 총명목 대비 왕복 0.20%를 적용했습니다. 기록된 펀딩 금리를 진입 명목에 적용한 근사로, 실시간 마크가격·강제청산·공용 BTC 헤지 운용은 검증하지 않았습니다. ChatGPT는 익명 후보·대조 원장의 산술만 대조했습니다.

The model buys an altcoin that falls substantially more than its past relationship with BTC suggests and shorts BTC at the same time. It sizes the two legs from their historical relationship while keeping gross notional fixed.

After modeled costs and approximate funding: +0.898% mean per month, +0.201% median, and -1.94% worst month. Across 16 random-entry controls matched by asset, UTC entry month and trade count, the median monthly mean was +0.081% (range -0.011% to +0.209%). Price triggers and exposures were not matched. The reused January to November 2026 window averaged +0.152% per month. At doubled costs the full mean was +0.650%, but the 2026 window was -0.016%. Entries occurred on 41.01% of dates. This result did not replace the Top 3. Selected on the same history from 100 settings; no unseen-sample or live test.

January 2020 to November 2026, 83 months. The fixed denominator is 30 sleeves, with the BTC sleeve kept in cash. Base friction is 0.20% round trip on gross leg notional. Recorded funding rates were applied to entry notional as an approximation. Mark-price funding, liquidation and operation of the shared BTC hedge were not verified. ChatGPT checked arithmetic on anonymized candidate and control ledgers only.

설정값과 원시 자료는 공개하지 않습니다. 투자 권유가 아닙니다.

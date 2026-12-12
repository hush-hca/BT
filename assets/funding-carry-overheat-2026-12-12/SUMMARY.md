# F01 과열 펀딩 캐리 / F01 funding carry

펀딩 지급이 크게 양수인 때 현물을 매수하고 같은 명목의 무기한 선물을 숏으로 잡는 캐리 규칙입니다. 펀딩이 더는 양수가 아니거나 보유 기간 상한에 도달하면 두 포지션을 청산합니다.

When confirmed funding is unusually positive, the model buys spot and shorts an equal notional of perpetual futures. Both legs close when funding is no longer positive or the holding cap is reached.

전체 고정자본 대비 누적 실현손익 +4.88%, 비용 두 배 +4.21%. 59건 중 47건 순수익, 거래당 평균 +1.46%(비용 두 배 +1.26%), 평균 19일 보유. 8종목 전체 가용 종목일 중 투입 13.5%, 비용 전 손익의 96.1%가 펀딩에서 나왔습니다. 거래별 명목수익 단순합은 2023년 +24.1%(22건), 2024년 +62.2%(33건), 2025년~2026년 4월 -0.3%(4건)였습니다. 이는 연간 자본 수익률이 아닙니다. 마지막 거래는 2025년 10월 11일입니다. 동일 고정자본을 배분한 상시 캐리 대조군은 +24.25%로, F01의 +4.88%보다 높아 승격을 보류합니다. F01의 시간봉 평가손익을 포함한 모형 최대낙폭은 -0.066%입니다. 청산 시점만 기록한 아래 곡선의 낙폭과는 다른 값입니다. 8종목을 미리 고른 결과이며 시간봉 종가 체결을 가정했습니다. 개별 호가·슬리피지·강제청산·ADL을 반영하지 않아 실계좌 위험을 보여주지 않습니다.

Cumulative realized PnL was +4.88% of fixed capital, or +4.21% at double modeled cost. Of 59 trades, 47 were profitable; mean net trade return +1.46%, or +1.26% at double cost, with a mean hold of 19 days. Positions were open for 13.5% of available symbol-days. Funding accounted for 96.1% of gross PnL. Simple sums of trade returns by entry year, not annual capital returns: 2023 +24.1% (22 trades), 2024 +62.2% (33), and 2025 to April 2026 -0.3% (4). The final trade occurred on October 11, 2025. The always-on carry control returned +24.25% on the same fixed capital, versus +4.88% for F01. Promotion remains on hold. Modeled maximum drawdown on hourly marked equity was -0.066%; it is not the drawdown of the realized-only chart. Eight assets were preselected; fills were modeled at hourly closes. The model does not reflect order-book execution, incremental slippage, liquidation or ADL.

8종목, 2023년 7월~2026년 4월 UTC. 청산일마다 비용 차감 거래손익을 기록해 고정자본 대비 누적한 값입니다. 미실현 손익·실시간 낙폭·상시 캐리 곡선은 포함하지 않습니다. / Eight assets, July 2023 to April 2026 UTC. Books net trade PnL on exit dates against fixed capital. Not marked equity, live drawdown or an always-on carry curve.

성과표는 모델에 따른 거래별 손익입니다. 결제·체결 상태나 미래 성과로 해석하지 마세요. 상세 설정과 원본 데이터는 공개하지 않습니다.

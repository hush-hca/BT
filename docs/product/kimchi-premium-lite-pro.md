# Kimchi premium dashboard product notes

Product and UI planning. Not a strategy report or a recommendation.

## Tool design: Lite and Pro / 툴 설계
### Lite (beginner) / Lite (초보자)
- One line: "USDT premium +1.3%, higher than 88% of the past year" plus a traffic light (green / yellow / red). / 한 줄 상태와 신호등.
- One recommended action at a time, with a simple reason, an expected result for 1,000,000 KRW (after fees), and a "what can break it" line. / 한 번에 한 가지 추천, 100만 원을 기준으로 수수료를 차감한 예상 결과, 예상 수익이 발생하지 않을 수 있는 조건을 한 줄로 안내합니다.
- Rules: premium +1% or higher and you hold coins: consider swapping holdings (exit near +0.5%). Premium -1.5% or lower: consider a reverse-premium hedge (exit near -0.5%). Otherwise wait. / 규칙.
- Plain words only; terms explained in a tap. No order buttons. / 쉬운 용어를 사용하고, 전문용어를 누르면 설명을 확인할 수 있도록 합니다. 주문 버튼은 제공하지 않습니다.

### Pro (advanced) / Pro(고급 사용자)
- Full readout: P, pT, pc, USD/KRW, funding rate, percentile, 24h change. / 전체 지표.
- All four methods side by side with net expected return after editable fees and slippage. / 4가지 방식을 수수료·슬리피지 입력값으로 비교.
- Round-trip condition calculator: (1 + p2) / (1 + p1) > (F1 x U1) / (F2 x U2). / 왕복 조건 계산기.
- Adjustable entry and exit thresholds with the 1-year backtest result for those values. / 진입·청산 기준을 조절하면 1년 백테스트 결과 표시.
- Hedge details: funding paid or received, basis, margin warnings. / 헤지 세부 정보: 펀딩비 지급 및 수취, 베이시스, 증거금 관련 경고.

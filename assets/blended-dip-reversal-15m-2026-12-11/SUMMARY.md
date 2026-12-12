# 이전 백테스트 결과 철회 / Previous backtest results withdrawn

2026-12-12

구성 규칙 두 개의 거래 건수와 테이커 매수량을 서로 바꿔 읽었습니다. 이전 결합 성과 수치와 손익 곡선을 철회합니다. 구성 규칙부터 다시 검증해야 합니다. 기존 수치의 산술 대조는 입력 열의 의미를 검증한 것이 아니었습니다.

Two component backtests read trade count and taker-buy volume as each other. The previous blend performance and PnL chart are withdrawn. The components need to be tested again first. The prior arithmetic check verified aggregation, not input meanings.

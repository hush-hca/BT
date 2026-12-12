# 이전 백테스트 결과 철회 / Previous backtest results withdrawn

2026-12-12

거래 건수와 테이커 매수량을 서로 바꿔 읽은 입력 오류가 발견됐습니다. 이전 성과 수치와 손익 곡선은 해당 전략의 검증 결과가 아니므로 철회합니다. 수정된 입력으로 다시 검증하기 전에는 결과를 사용하지 마세요. 기존 수치의 산술 대조는 입력 열의 의미를 검증한 것이 아니었습니다.

The backtest read trade count and taker-buy volume as each other. The previous performance figures and PnL chart do not validate the stated strategy and have been withdrawn. Do not rely on the previous results. The prior arithmetic check verified aggregation, not input meanings.

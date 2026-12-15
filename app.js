import { researchReports, researchLineage } from './research-reports.js';
import { renderResearchReport } from './research-renderer.js';

const baseline = [
  { id: 5016, btc: [18, 27.8, 0.07, 1.09], eth: [11, 36.4, 0.42, 1.66], rules: [60, 0.75, 50, 30, 100, 0.10, 3] },
  { id: 4970, btc: [33, 27.3, 0.06, 1.08], eth: [24, 37.5, 0.46, 1.73], rules: [60, 0.75, 30, 30, 0, 0.50, 3] },
  { id: 3350, btc: [23, 26.1, 0.02, 1.03], eth: [17, 41.2, 0.60, 2.02], rules: [40, 0.50, 30, 30, 0, 0.50, 3] },
];

const dailyWPattern = [{
  id: 1,
  assets: {
    BTCUSDT: [21, 47.61904761904761, 0.4638673906146409, 2.2366243428062362],
    ETHUSDT: [19, 47.368421052631575, 0.4617782234700181, 2.6512017652944007],
    SOLUSDT: [12, 25, 0.12386567447216211, 1.307159664306917],
    PEPEUSDT: [5, 40, 0.27117421303702194, 1.6324571191802077],
    DOGEUSDT: [13, 38.46153846153847, 0.4475659569224605, 2.347326343334808],
  },
  rules: [],
}];

const variants = [
  { id: 21, btc: [13, 38.5, 0.47, 1.76], eth: [14, 50.0, 0.96, 2.92], rules: [60, 0.75, 30, 30, 0, 0.50, 3] },
  { id: 20, btc: [13, 30.8, 0.15, 1.22], eth: [14, 50.0, 0.95, 2.91], rules: [60, 0.75, 30, 30, 0, 0.10, 3] },
  { id: 29, btc: [9, 33.3, 0.28, 1.42], eth: [13, 53.8, 1.11, 3.40], rules: [60, 0.75, 50, 30, 0, 0.50, 3] },
];

const pepe = [
  { id: 21, assets: { PEPEUSDT: [11, 9.1, -0.65, 0.29, -8.0], SOLUSDT: [19, 26.3, 0.03, 1.04, -7.0], XRPUSDT: [15, 13.3, -0.48, 0.44, -9.0], LINKUSDT: [13, 38.5, 0.50, 1.81, -4.08], ADAUSDT: [18, 33.3, 0.30, 1.44, -7.0], AVAXUSDT: [11, 27.3, 0.07, 1.10, -3.0] }, rules: [60, 0.75, 30, 30, 0, 0.50, 3] },
  { id: 20, assets: { PEPEUSDT: [11, 9.1, -0.65, 0.29, -8.0], SOLUSDT: [20, 25.0, -0.03, 0.97, -7.0], XRPUSDT: [15, 13.3, -0.48, 0.44, -9.0], LINKUSDT: [14, 42.9, 0.65, 2.13, -4.0], ADAUSDT: [18, 33.3, 0.29, 1.44, -7.0], AVAXUSDT: [11, 27.3, 0.07, 1.10, -3.0] }, rules: [60, 0.75, 30, 30, 0, 0.10, 3] },
  { id: 29, assets: { PEPEUSDT: [9, 11.1, -0.57, 0.36, -6.0], SOLUSDT: [17, 29.4, 0.15, 1.21, -6.0], XRPUSDT: [11, 18.2, -0.29, 0.64, -6.0], LINKUSDT: [10, 40.0, 0.56, 1.93, -3.08], ADAUSDT: [15, 26.7, 0.04, 1.05, -7.0], AVAXUSDT: [10, 30.0, 0.18, 1.26, -3.0] }, rules: [60, 0.75, 50, 30, 0, 0.50, 3] },
];

const fourHour = [
  { id: 21, assets: { BTCUSDT: [135, 29.6, 0.10, 1.14], ETHUSDT: [123, 24.4, -0.09, 0.89], PEPEUSDT: [79, 30.4, 0.17, 1.24], XRPUSDT: [126, 24.6, -0.08, 0.89], SOLUSDT: [124, 25.8, -0.02, 0.98], ADAUSDT: [129, 27.9, 0.06, 1.08], AVAXUSDT: [123, 23.6, -0.11, 0.86], LINKUSDT: [119, 28.6, 0.08, 1.12] }, rules: [60, 0.75, 30, 30, 0, 0.50, 3] },
  { id: 20, assets: { BTCUSDT: [162, 29.0, 0.06, 1.08], ETHUSDT: [129, 24.0, -0.12, 0.85], PEPEUSDT: [84, 27.4, 0.04, 1.06], XRPUSDT: [148, 24.3, -0.11, 0.85], SOLUSDT: [145, 25.5, -0.04, 0.95], ADAUSDT: [138, 26.8, -0.00, 1.00], AVAXUSDT: [143, 25.2, -0.06, 0.92], LINKUSDT: [132, 28.8, 0.08, 1.11] }, rules: [60, 0.75, 30, 30, 0, 0.10, 3] },
  { id: 29, assets: { BTCUSDT: [103, 30.1, 0.12, 1.17], ETHUSDT: [99, 25.3, -0.05, 0.93], PEPEUSDT: [55, 30.9, 0.19, 1.28], XRPUSDT: [97, 23.7, -0.12, 0.84], SOLUSDT: [101, 26.7, 0.02, 1.03], ADAUSDT: [99, 31.3, 0.18, 1.27], AVAXUSDT: [98, 24.5, -0.07, 0.91], LINKUSDT: [93, 32.3, 0.23, 1.33] }, rules: [60, 0.75, 50, 30, 0, 0.50, 3] },
];

const fourHour2r = [
  { id: 21, assets: { BTCUSDT: [155, 36.1, 0.01, 1.01], ETHUSDT: [131, 32.1, -0.10, 0.86], PEPEUSDT: [82, 37.8, 0.09, 1.15], XRPUSDT: [139, 31.7, -0.11, 0.83], SOLUSDT: [134, 33.6, -0.04, 0.94], ADAUSDT: [137, 37.2, 0.06, 1.09], AVAXUSDT: [136, 30.1, -0.15, 0.79], LINKUSDT: [131, 33.6, -0.04, 0.93] }, rules: [60, 0.75, 30, 30, 0, 0.50, 2] },
  { id: 20, assets: { BTCUSDT: [173, 35.8, -0.03, 0.96], ETHUSDT: [139, 30.2, -0.17, 0.76], PEPEUSDT: [85, 35.3, 0.01, 1.02], XRPUSDT: [156, 27.6, -0.24, 0.66], SOLUSDT: [153, 32.0, -0.09, 0.86], ADAUSDT: [145, 37.9, 0.06, 1.10], AVAXUSDT: [147, 29.9, -0.16, 0.77], LINKUSDT: [138, 34.1, -0.04, 0.94] }, rules: [60, 0.75, 30, 30, 0, 0.10, 2] },
  { id: 29, assets: { BTCUSDT: [116, 38.8, 0.09, 1.14], ETHUSDT: [101, 32.7, -0.08, 0.88], PEPEUSDT: [57, 40.4, 0.17, 1.28], XRPUSDT: [102, 29.4, -0.18, 0.75], SOLUSDT: [107, 35.5, 0.02, 1.03], ADAUSDT: [102, 40.2, 0.14, 1.23], AVAXUSDT: [108, 29.6, -0.15, 0.78], LINKUSDT: [102, 37.3, 0.06, 1.10] }, rules: [60, 0.75, 50, 30, 0, 0.50, 2] },
];

const cat3Quality = [
  {
    id: 1,
    metrics: ['483', '+21.77%', '20.28%', '+0.48%', '1.26'],
    rules: [
      ['Signal universe', 'Cat3 fresh breakouts · 638 contracts'],
      ['Walk-forward split', '12M train · 6M validation · 3M outer test'],
      ['Portfolio', '10 positions · 10% current-equity notional · no leverage'],
      ['Entry', 'First executable hourly open after the completed trigger'],
      ['Exit', 'Validation-selected policy · 48h maximum hold'],
      ['Friction', '0.20% round-trip fee/slippage · funding excluded'],
      ['Selection gate', 'Positive validation return and mean trade; otherwise cash'],
    ],
  },
];

const cat3QualifiedFixed = [
  { id: 1, label: { ko: 'B · Hold 48h · Shortlist', en: 'B · Hold 48h · Shortlist' }, metrics: ['539', '+55.18%', '31.23%', '+0.96%', '49.17%', '1.37', '8.98%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '48시간 보유 후 시간 청산 / 48-hour time exit'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 2, label: { ko: 'B · Hold 48h · Filter-first', en: 'B · Hold 48h · Filter-first' }, metrics: ['631', '+67.27%', '37.28%', '+0.97%', '48.81%', '1.39', '10.49%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '48시간 보유 후 시간 청산 / 48-hour time exit'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 3, label: { ko: 'B · Fixed 5% · Shortlist', en: 'B · Fixed 5% · Shortlist' }, metrics: ['559', '+32.36%', '24.82%', '+0.62%', '42.93%', '1.25', '7.13%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '고정 -5% 손절 또는 48시간 시간 청산 / fixed -5% stop or 48-hour exit'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 4, label: { ko: 'B · Fixed 5% · Filter-first', en: 'B · Fixed 5% · Filter-first' }, metrics: ['651', '+42.60%', '27.15%', '+0.66%', '43.63%', '1.28', '8.49%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '고정 -5% 손절 또는 48시간 시간 청산 / fixed -5% stop or 48-hour exit'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 5, label: { ko: 'B · ATR 2x · Shortlist', en: 'B · ATR 2x · Shortlist' }, metrics: ['567', '+10.18%', '28.99%', '+0.29%', '38.45%', '1.11', '6.43%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '진입 시점 고정 4시간 ATR14의 2배 손절 또는 48시간 청산'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 6, label: { ko: 'B · ATR 2x · Filter-first', en: 'B · ATR 2x · Filter-first' }, metrics: ['661', '+18.09%', '30.54%', '+0.36%', '39.64%', '1.15', '7.63%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '진입 시점 고정 4시간 ATR14의 2배 손절 또는 48시간 청산'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 7, label: { ko: 'B · ATR 3x · Shortlist', en: 'B · ATR 3x · Shortlist' }, metrics: ['551', '+29.75%', '32.77%', '+0.62%', '44.65%', '1.22', '7.72%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '진입 시점 고정 4시간 ATR14의 3배 손절 또는 48시간 청산'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 8, label: { ko: 'B · ATR 3x · Filter-first', en: 'B · ATR 3x · Filter-first' }, metrics: ['650', '+35.12%', '34.80%', '+0.60%', '44.46%', '1.23', '9.09%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '진입 시점 고정 4시간 ATR14의 3배 손절 또는 48시간 청산'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 9, label: { ko: 'B · Structure · Shortlist', en: 'B · Structure · Shortlist' }, metrics: ['581', '+31.39%', '23.14%', '+0.58%', '35.97%', '1.26', '5.85%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', 'boxHigh - 0.5 ATR 구조 이탈, 3 ATR 비상 손절, 최대 48시간'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 10, label: { ko: 'B · Structure · Filter-first', en: 'B · Structure · Filter-first' }, metrics: ['685', '+50.75%', '25.17%', '+0.70%', '37.37%', '1.34', '7.07%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', 'boxHigh - 0.5 ATR 구조 이탈, 3 ATR 비상 손절, 최대 48시간'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 11, label: { ko: 'B · Stalled · Shortlist', en: 'B · Stalled · Shortlist' }, metrics: ['583', '+10.49%', '29.64%', '+0.27%', '36.54%', '1.11', '6.42%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '12시간 수익 비양수 및 저항선 아래 종가 시 청산, 3 ATR 손절, 최대 48시간'], ['랭킹 / Ranking', 'shortlist 후 B 필터 적용 / rank shortlist, then apply B'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
  { id: 12, label: { ko: 'B · Stalled · Filter-first', en: 'B · Stalled · Filter-first' }, metrics: ['679', '+19.99%', '32.15%', '+0.37%', '37.85%', '1.16', '7.70%'], rules: [['필터 / Filter', 'B · 훈련 구간 BTC 상대 7일 로그수익 하위 20% / lowest training quintile'], ['청산 / Exit', '12시간 수익 비양수 및 저항선 아래 종가 시 청산, 3 ATR 손절, 최대 48시간'], ['랭킹 / Ranking', 'B 필터 후 shortlist 랭킹 / apply B, then rank shortlist'], ['포트폴리오 / Portfolio', '최대 10개 · 진입당 자산 10% · 무레버리지'], ['비용 / Friction', '왕복 0.20% 수수료·슬리피지 · funding 제외'], ['상태 / Status', '전체 기간 사후 진단 통과 · 실전 승격 아님']] },
];

const reports = [
{
  id: 'funding-extreme-reversal',
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: '극단적 펀딩비 역추세 롱', en: 'Funding-Extreme Contrarian Long' },
  desc: {
    ko: '펀딩비(선물 시장에서 롱 포지션과 숏 포지션 보유자 사이에서 주기적으로 지급되는 금액)가 비정상적으로 큰 마이너스가 되는 것을 신호로 삼아 롱을 보유하다가, 펀딩이 정상으로 돌아오면 정해진 시간 안에 청산하는 역추세 규칙입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 다만 현재 기준의 주요 코인 목록을 과거 데이터에 적용한 시험이라는 한계가 있습니다. 백테스트 연구이며 실주문 검증은 없습니다.',
    en: 'The signal is an unusually negative funding rate, the periodic fee exchanged between the long and short sides of a perpetual futures market. When funding turns deeply negative, the rule goes long and exits when funding normalizes, within a fixed time cap. Results are an equal-weight portfolio average across several major coins, not a cherry-picked coin. One caveat: today\'s list of major coins was applied to older data. Backtest research only; no live execution.'
  },
  status: {
    ko: '가정한 거래 비용을 반영한 과거 시뮬레이션에서는 작은 양의 엣지가 나타났지만, 2026년 구간(1~11월)만 보면 0에 가까운 수익률 또는 소폭 손실이었고, 표본 밖 검증과 실주문 검증은 없습니다. 현재 수익성이 확인된 전략이 아니라 과거 데이터에서만 양수였던 후보입니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균입니다. 초기에는 상장된 코인이 10~22개뿐이라 그만큼 희석됩니다. 두 배 비용 스트레스에서도 월평균 +0.23%로 과거 평균은 양수를 유지했습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 투자 권유 아님.',
    en: 'A small positive edge appeared in historical simulation after modeled costs, but the 2026 portion (January to November) was flat to slightly negative, and no out-of-sample or live validation exists. This is a candidate that was positive only in historical data, not a proven or currently profitable strategy. Monthly returns are grouped by entry month, while the chart and max drawdown book closed trades on the exit date; neither includes open-position mark-to-market. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market), an equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero). Early months are diluted since only 10-22 coins were listed. The historical mean stayed positive at +0.23% per month under a double-cost stress. Entry/exit settings and raw data are not published. Not investment advice.'
  },
  performance: {
    headers: {
      ko: ['월평균 / 중앙값', '승률 / PF', '최대 낙폭(실현 기준)', '거래 빈도', '2026년 1~11월', '상태'],
      en: ['Monthly mean / median', 'Win rate / PF', 'Max drawdown (realized)', 'Trade frequency', '2026 Jan-Nov', 'Status']
    }
  },
  configs: [{
    id: 1,
    label: { ko: '포트폴리오 단일 규칙 · 3,214건', en: 'Single portfolio rule · 3,214 trades' },
    metrics: ['+0.49% / +0.40%', '48.7% / 1.21', '-15.4%', '하루 평균 1.27건 · 거래일 51% / 1.27 per day avg, 51% of days', '-0.01%/월 / -0.01% per month', '후보 · 실전 승격 아님 / candidate, not promoted'],
    rules: [
      ['신호 / Signal', '비정상적으로 큰 마이너스 펀딩 / unusually negative funding'],
      ['청산 / Exit', '펀딩 정상화 시 또는 정해진 시간 상한 / when funding normalizes, or a fixed time cap'],
      ['유니버스 / Universe', '여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection'],
      ['비용 / Friction', '모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately'],
      ['공개 범위 / Disclosure', '진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld.']
    ]
  }],
  charts: ['/assets/funding-extreme-reversal-15m-2026-12-11/pnl-realized.png'],
  captions: ['실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -15.4%는 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -15.4% is measured on this series.'],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/funding-extreme-reversal-15m-2026-12-11/SUMMARY.md']
  ]
},
  {"id":"top3-donchian-12h","date":"2026-12-08","customPerformance":true,"timeframe":"12h","marketLabel":"Bybit USDT perpetuals · 11 coins · 2020-11 to 2026-12","name":{"ko":"Top 3 · 12시간 돈치안 + 상대강도 + BTC 게이트 재현","en":"Top 3 · 12h Donchian + Relative Strength + BTC Gate, Re-run"},"desc":{"ko":"같은 신호를 사이즈·레버리지·청산만 달리한 공격형·중간형·보수형 3가지로 Bybit 데이터에 다시 돌렸습니다. 원문 명세의 성과를 재현하지 못했고, 결과는 록 손절선 적용 시점 가정에 크게 좌우됩니다. 파라미터는 원문이 같은 기간에서 고른 값입니다.","en":"Re-runs one signal on Bybit data in three designs (aggressive, medium, conservative) that differ only in size, leverage and exit. The original spec's numbers were not reproduced, and the result depends heavily on when the lock stop becomes active. Parameters were picked by the spec's author on the same history."},"status":{"ko":"2020-11-20~2026-12-08. ①은 x6.47 (월평균 +4.3%, 최대 낙폭 -68.7%, 승률 8%), ②는 x2.948 (-40.1%), ③은 x1.332 (-23.0%). 원문은 ① 월평균 +24.4%, 최대 낙폭 -38.4%라고 했습니다. ①의 수익이 가장 큰 거래 5건가 전체 이익의 98%입니다. 펀딩비·슬리피지 제외, 실전 검증 없음, 투자 권유 아님.","en":"2020-11-20 to 2026-12-08. Design 1 ends at x6.47 (mean month +4.3%, max drawdown -68.7%, win rate 8%), design 2 at x2.948 (-40.1%), design 3 at x1.332 (-23.0%). The spec claimed +24.4% mean month and -38.4% drawdown for design 1. The top 5 trades of design 1 are 98% of its profit. Funding and slippage excluded, no live validation, not investment advice."},"configs":[{"id":1,"label":{"ko":"① 공격형 · 11% 사이즈 · 3x · 피라미드","en":"① Aggressive · 11% size · 3x · pyramid"},"metrics":["564","+547% (x6.47)","1.79","+77% / -6.9%","8%","1.67","-68.7%","+4.3% / +3.2%"],"rules":[["신호 / Signal","12시간 봉 종가가 직전 60봉 종가 최고치 돌파 + 7일(14봉) 상대강도 상위 4 + BTC 게이트 UP / 12h close above the prior 60-bar high close, top-4 7-day relative strength, BTC gate up"],["BTC 게이트 / Gate","BTC 1시간 종가가 EMA2000 위 (12시간 봉 마감 시점) / BTC 1h close above EMA(2000), read at the 12h close"],["진입 / Entry","신호가 켜진 첫 봉의 다음 봉 시가, 최대 4포지션·코인당 1개 / next bar open after the first signal bar; max 4 positions, one per coin"],["손절 / Stop","-3% 스탑, 갭이면 시가 체결 / -3% stop, gap fills at the open"],["록 / Lock","+3% 터치 시 손절선을 +1%로 이동(다음 봉부터 적용), 록 청산 뒤 신호가 살아 있으면 재진입 / at a +3% touch move the stop to +1% (active from the next bar); re-enter after a lock exit if the signal is still on"],["피라미드 / Pyramid","+3% 터치 시 같은 크기 1유닛 추가(총 2유닛) / add one equal unit at +3% (2 units total)"],["최대 보유 / Max hold","14일(28봉) 후 종가 청산 / exit at the close after 14 days (28 bars)"],["비용 / Friction","편도 0.1% × 레버리지, 슬리피지·펀딩비 제외 / 0.1% per side × leverage; no slippage or funding"],["데이터 / Data","Bybit USDT 선물 1시간봉을 12시간으로 묶음, 2020-11-20~2026-12-08, 코인은 상장 시점부터 편입 / Bybit USDT perps 1h built into 12h bars; coins added as they listed"],["월 수익 / Monthly","평균 +4.3%, 중앙값 +0.0%, 최악 -19.4%, 수익 난 달 27% / mean +4.3%, median +0.0%, worst -19.4%, profitable months 27%"],["최대 낙폭 / Max DD","-68.7% (12시간 봉 시가평가), 2025-26 -25.0% / mark-to-market on 12h bars; 2025-26 -25.0%"],["샤프 / Sharpe","0.83 (일간, 365일 연환산) / daily, annualized over 365 days"],["수수료 2배 / Fees doubled","누적 x3.941, 최대 낙폭 -75.4% / final x3.941, max DD -75.4%"],["록 즉시 체결 가정 / Lock fires in the same bar","누적 x0, 최대 낙폭 -100.0% / final x0, max DD -100.0%"],["청산 구성 / Exits","손절 317 · 록 202 · 시간 45 / stop 317, lock 202, time 45"],["이익 집중 / Profit concentration","수익이 가장 큰 거래 5건가 전체 이익의 98% / top 5 trades = 98% of total profit"]]},{"id":2,"label":{"ko":"② 중간형 · 5% 사이즈 · 3x · 피라미드","en":"② Medium · 5% size · 3x · pyramid"},"metrics":["564","+195% (x2.948)","1.79","+77% / -6.9%","8%","1.69","-40.1%","+1.9% / +1.5%"],"rules":[["신호 / Signal","12시간 봉 종가가 직전 60봉 종가 최고치 돌파 + 7일(14봉) 상대강도 상위 4 + BTC 게이트 UP / 12h close above the prior 60-bar high close, top-4 7-day relative strength, BTC gate up"],["BTC 게이트 / Gate","BTC 1시간 종가가 EMA2000 위 (12시간 봉 마감 시점) / BTC 1h close above EMA(2000), read at the 12h close"],["진입 / Entry","신호가 켜진 첫 봉의 다음 봉 시가, 최대 4포지션·코인당 1개 / next bar open after the first signal bar; max 4 positions, one per coin"],["손절 / Stop","-3% 스탑, 갭이면 시가 체결 / -3% stop, gap fills at the open"],["록 / Lock","+3% 터치 시 손절선을 +1%로 이동(다음 봉부터 적용), 록 청산 뒤 신호가 살아 있으면 재진입 / at a +3% touch move the stop to +1% (active from the next bar); re-enter after a lock exit if the signal is still on"],["피라미드 / Pyramid","+3% 터치 시 같은 크기 1유닛 추가(총 2유닛) / add one equal unit at +3% (2 units total)"],["최대 보유 / Max hold","14일(28봉) 후 종가 청산 / exit at the close after 14 days (28 bars)"],["비용 / Friction","편도 0.1% × 레버리지, 슬리피지·펀딩비 제외 / 0.1% per side × leverage; no slippage or funding"],["데이터 / Data","Bybit USDT 선물 1시간봉을 12시간으로 묶음, 2020-11-20~2026-12-08, 코인은 상장 시점부터 편입 / Bybit USDT perps 1h built into 12h bars; coins added as they listed"],["월 수익 / Monthly","평균 +1.9%, 중앙값 +0.0%, 최악 -9.5%, 수익 난 달 27% / mean +1.9%, median +0.0%, worst -9.5%, profitable months 27%"],["최대 낙폭 / Max DD","-40.1% (12시간 봉 시가평가), 2025-26 -12.4% / mark-to-market on 12h bars; 2025-26 -12.4%"],["샤프 / Sharpe","0.79 (일간, 365일 연환산) / daily, annualized over 365 days"],["수수료 2배 / Fees doubled","누적 x2.333, 최대 낙폭 -46.4% / final x2.333, max DD -46.4%"],["록 즉시 체결 가정 / Lock fires in the same bar","누적 x0.026, 최대 낙폭 -97.4% / final x0.026, max DD -97.4%"],["청산 구성 / Exits","손절 317 · 록 202 · 시간 45 / stop 317, lock 202, time 45"],["이익 집중 / Profit concentration","수익이 가장 큰 거래 5건가 전체 이익의 82% / top 5 trades = 82% of total profit"]]},{"id":3,"label":{"ko":"③ 보수형 · 5% 사이즈 · 2x · 피라미드 없음","en":"③ Conservative · 5% size · 2x · no pyramid"},"metrics":["564","+33% (x1.332)","1.79","+12% / -6.2%","40%","1.32","-23.0%","+0.4% / +0.5%"],"rules":[["신호 / Signal","12시간 봉 종가가 직전 60봉 종가 최고치 돌파 + 7일(14봉) 상대강도 상위 4 + BTC 게이트 UP / 12h close above the prior 60-bar high close, top-4 7-day relative strength, BTC gate up"],["BTC 게이트 / Gate","BTC 1시간 종가가 EMA2000 위 (12시간 봉 마감 시점) / BTC 1h close above EMA(2000), read at the 12h close"],["진입 / Entry","신호가 켜진 첫 봉의 다음 봉 시가, 최대 4포지션·코인당 1개 / next bar open after the first signal bar; max 4 positions, one per coin"],["손절 / Stop","-3% 스탑, 갭이면 시가 체결 / -3% stop, gap fills at the open"],["록 / Lock","+3% 터치 시 손절선을 +1%로 이동(다음 봉부터 적용), 록 청산 뒤 신호가 살아 있으면 재진입 / at a +3% touch move the stop to +1% (active from the next bar); re-enter after a lock exit if the signal is still on"],["피라미드 / Pyramid","없음 / none"],["최대 보유 / Max hold","14일(28봉) 후 종가 청산 / exit at the close after 14 days (28 bars)"],["비용 / Friction","편도 0.1% × 레버리지, 슬리피지·펀딩비 제외 / 0.1% per side × leverage; no slippage or funding"],["데이터 / Data","Bybit USDT 선물 1시간봉을 12시간으로 묶음, 2020-11-20~2026-12-08, 코인은 상장 시점부터 편입 / Bybit USDT perps 1h built into 12h bars; coins added as they listed"],["월 수익 / Monthly","평균 +0.4%, 중앙값 +0.0%, 최악 -4.1%, 수익 난 달 30% / mean +0.4%, median +0.0%, worst -4.1%, profitable months 30%"],["최대 낙폭 / Max DD","-23.0% (12시간 봉 시가평가), 2025-26 -5.4% / mark-to-market on 12h bars; 2025-26 -5.4%"],["샤프 / Sharpe","0.51 (일간, 365일 연환산) / daily, annualized over 365 days"],["수수료 2배 / Fees doubled","누적 x1.192, 최대 낙폭 -26.9% / final x1.192, max DD -26.9%"],["록 즉시 체결 가정 / Lock fires in the same bar","누적 x0.218, 최대 낙폭 -78.3% / final x0.218, max DD -78.3%"],["청산 구성 / Exits","손절 317 · 록 202 · 시간 45 / stop 317, lock 202, time 45"],["이익 집중 / Profit concentration","수익이 가장 큰 거래 5건가 전체 이익의 120% / top 5 trades = 120% of total profit"]]}],"performance":{"headers":{"ko":["거래","누적 수익(전체 기간)","주당 거래","평균 이익 / 평균 손실(증거금 대비)","승률","PF","최대 낙폭","월평균 전체 / 2025-26"],"en":["Trades","Cumulative (full period)","Trades / week","Mean win / mean loss (on margin)","Win rate","PF","Max DD","Mean month: all / 2025-26"]}},"charts":["/charts/top3-equity.svg","/charts/top3-drawdown.svg","/charts/top3-yearly.svg","/charts/top3-sensitivity.svg"],"captions":["Equity of $1,000 by design (log scale)","Drawdown from peak by design","Return by calendar year","Final value of $1 under three assumptions: base, doubled fees, lock stop inside the same bar"],"files":[["요약·규칙·민감도 (한/영)","Summary, rules and sensitivity (KO/EN)","/assets/top3-donchian-12h-2026-12-08/SUMMARY.md"],["거래 목록 (3개 전략, 1692건)","Trade list (3 designs, 1692)","/assets/top3-donchian-12h-2026-12-08/trades.csv"],["월별 수익률","Monthly returns","/assets/top3-donchian-12h-2026-12-08/monthly-returns.csv"]]},
  {"id":"kimp-lite-pro","date":"2026-11-29","customPerformance":true,"timeframe":"1h / up to 30 days","marketLabel":"Upbit BTC·USDT vs Bybit BTC · 1 year","name":{"ko":"김치 프리미엄 · 1년 백테스트","en":"Kimchi Premium · 1-Year Backtest"},"desc":{"ko":"김치 프리미엄을 활용한 네 가지 매매 방식을 1년 데이터로 비교했습니다. 진입·청산 기준은 사후에 선택했으며, 자산 전송과 환전 한도는 반영하지 않았습니다.","en":"Compares four kimchi-premium strategies over one year. Entry and exit thresholds were selected retrospectively; transfer and FX limits were not modeled."},"status":{"ko":"총 김프는 거의 전부가 USDT 김프입니다(상관 1.0). 1년 범위는 −4.2%~+3.8%, 중앙값 +0.34%. 보유 자산 교체가 앞뒤 반기 모두 비슷한 수익(+0.48 / +0.54%)이었고 나머지는 후반기에 약해졌습니다. 백테스트 관측 빈도는 주당 0.3~0.6회였습니다. 투자 권유 아님.","en":"Almost all of the total premium is the USDT premium (correlation 1.0). One-year range −4.2% to +3.8%, median +0.34%. Swap holding earned similar amounts in both halves (+0.48 / +0.54%); the others faded in the second half. Observed backtest frequency was 0.3 to 0.6 trades per week. Not investment advice."},"configs":[{"id":1,"label":{"ko":"보유 자산 교체 · 김프 +1% 이상에서 시작 → +0.5% 이하에서 종료","en":"Swap holding · enter at +1% or higher, exit at +0.5% or lower"},"metrics":["29","+15.50%","0.56","+0.50%","79%","12.1","0.5%","+0.48 / +0.54%"],"rules":[["방식 / Method","보유 코인을 팔고 같은 수량을 해외 선물 롱으로 바꿈 / sell held coin, go long the same size on a foreign perp"],["비용 가정 / Cost assumed","0.25% 왕복 / round trip, 슬리피지 제외 / no slippage"],["평균 보유 / Mean hold","3.9일 / days"],["최악·최고 / Worst, best","-0.48% / +2.44%"],["최대 보유 / Max hold","30일 후 강제 청산 / forced exit after 30 days"],["데이터 / Data","업비트 BTC·USDT 원화 1시간봉, 바이빗 BTC 현물·무기한 선물, 일별 환율 / Upbit BTC and USDT hourly, Bybit BTC spot and perp, daily USD/KRW"]]},{"id":2,"label":{"ko":"역프 헤지 · −1.5% 이하에서 시작 → −0.5%에서 종료","en":"Reverse-premium hedge · enter at −1.5% or lower, exit at −0.5%"},"metrics":["14","+7.50%","0.27","+0.52%","71%","5.3","1%","+1.20 / +0.25%"],"rules":[["방식 / Method","국내 현물 롱 + 해외 선물 숏 / domestic spot long + foreign perp short"],["비용 가정 / Cost assumed","0.25% 왕복 / round trip, 슬리피지 제외 / no slippage"],["평균 보유 / Mean hold","5일 / days"],["최악·최고 / Worst, best","-1.02% / +1.86%"],["최대 보유 / Max hold","30일 후 강제 청산 / forced exit after 30 days"],["데이터 / Data","업비트 BTC·USDT 원화 1시간봉, 바이빗 BTC 현물·무기한 선물, 일별 환율 / Upbit BTC and USDT hourly, Bybit BTC spot and perp, daily USD/KRW"]]},{"id":3,"label":{"ko":"국내 USDT 대기 · −1% 이하에서 시작 → −0.5%에서 종료","en":"Hold domestic USDT · enter at −1% or lower, exit at −0.5%"},"metrics":["25","+8.70%","0.48","+0.34%","72%","3.2","1.9%","+0.69 / +0.06%"],"rules":[["방식 / Method","역프일 때 국내 USDT 보유, 회복되면 매도 / hold domestic USDT during reverse premium, sell on recovery"],["비용 가정 / Cost assumed","0.15% 왕복 / round trip, 슬리피지 제외 / no slippage"],["평균 보유 / Mean hold","3.4일 / days"],["최악·최고 / Worst, best","-1.01% / +1.53%"],["최대 보유 / Max hold","30일 후 강제 청산 / forced exit after 30 days"],["데이터 / Data","업비트 BTC·USDT 원화 1시간봉, 바이빗 BTC 현물·무기한 선물, 일별 환율 / Upbit BTC and USDT hourly, Bybit BTC spot and perp, daily USD/KRW"]]},{"id":4,"label":{"ko":"코인 왕복 · −1.5% 이하에서 시작 → −1%에서 종료","en":"Coin round trip · enter at −1.5% or lower, exit at −1%"},"metrics":["21","+8.80%","0.4","+0.41%","57%","2.2","2.6%","+1.33 / +0.12%"],"rules":[["방식 / Method","국내에서 사서 해외에서 팔고 다시 국내로 / buy domestic, sell abroad, return"],["비용 가정 / Cost assumed","0.40% 왕복 / round trip, 슬리피지 제외 / no slippage"],["평균 보유 / Mean hold","2.6일 / days"],["최악·최고 / Worst, best","-2.59% / +3.81%"],["최대 보유 / Max hold","30일 후 강제 청산 / forced exit after 30 days"],["데이터 / Data","업비트 BTC·USDT 원화 1시간봉, 바이빗 BTC 현물·무기한 선물, 일별 환율 / Upbit BTC and USDT hourly, Bybit BTC spot and perp, daily USD/KRW"]]}],"performance":{"headers":{"ko":["거래","누적(전액·복리)","주당 횟수","평균 거래","승률","PF","최대 낙폭","앞 / 뒤 반기 평균"],"en":["Trades","Cumulative (full, compounded)","Per week","Mean trade","Win rate","PF","Max DD","First / second half mean"]}},"charts":["/charts/kimp-premium-1y.svg","/charts/kimp-levels.svg","/charts/kimp-equity.svg","/charts/kimp-halves.svg"],"captions":["Total vs USDT premium, 1 year","How often each premium level occurred","Cumulative return by method","Mean trade, first vs second half"],"files":[["요약·툴 설계 (한/영)","Summary and tool design (KO/EN)","/assets/kimp-lite-pro-2026-11-29/SUMMARY.md"],["거래 목록 (89건)","Trade list (89)","/assets/kimp-lite-pro-2026-11-29/trades.csv"],["파라미터 격자 (129개)","Parameter grid (129)","/assets/kimp-lite-pro-2026-11-29/grid.csv"]]},
  {"id":"dog-short-fr-1y","date":"2026-11-28","customPerformance":true,"timeframe":"1h / 72h maximum","marketLabel":"Bybit USDT perpetuals · Dog short tags + funding · 1 year","name":{"ko":"Dog · 숏 XYZ + 펀딩비(F) 1년 백테스트","en":"Dog · Short XYZ + Funding (F), 1-Year Backtest"},"desc":{"ko":"Dog의 X·Y·Z 태그에 펀딩비 조건(F)을 더해 1년(2025-11-28~2026-11-25) 동안 조합을 다시 비교했습니다. 급등 구간만 추려 검사했고, 조합 기준은 사후 선택이라 과최적화 위험이 있습니다.","en":"Re-compares the Dog X, Y, Z tags with a funding filter (F) over one year (2025-11-28 to 2026-11-25). Only spike windows were scanned, and the cutoffs were chosen after the fact, so overfitting is possible."},"status":{"ko":"펀딩 과열(+0.01% 이상)이면 XYZ·YZ 모두 수익이 사라집니다. XYZ는 펀딩 조건 없이도 1년 내내 양수(119건, 승률 67%, 평균 +6.7%)이고, YZ는 펀딩 −0.03% 이하일 때만 쓸 만합니다(187건, +4.0%). 펀딩비 지급분은 평균에 미반영이라 실제는 더 낮습니다. 투자 권유가 아니며 실제 주문은 실행하지 않습니다.","en":"Hot funding (≥ +0.01%) wipes out the edge in both XYZ and YZ. XYZ is positive all year without a funding filter (119 trades, 67% win, +6.7% mean). YZ works only when funding is ≤ −0.03% (187 trades, +4.0%). Funding payments are not in the mean, so real results are lower. Not investment advice."},"configs":[{"id":1,"label":{"ko":"XYZ (펀딩 조건 없음)","en":"XYZ (no funding filter)"},"metrics":["119","+79.9%","2.3","+6.7%","67%","2.04","+8.0 / +7.5 / +4.9%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+12.6% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","+2.1% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","9.2% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":2,"label":{"ko":"XYZ + F (펀딩 +0.01% 미만)","en":"XYZ + F (funding below +0.01%)"},"metrics":["67","+41.7%","1.3","+6.2%","67%","1.99","-5.6 / +6.7 / +7.6%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+16.2% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","+2.5% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","7.8% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":3,"label":{"ko":"XYZ + 펀딩 과열 (+0.01% 이상)","en":"XYZ + hot funding (≥ +0.01%)"},"metrics":["17","+0.3%","0.3","+0.2%","53%","1.02","+0.0 / +5.9 / -4.9%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+6.7% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","+0.8% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","7.4% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":4,"label":{"ko":"YZ (펀딩 조건 없음)","en":"YZ (no funding filter)"},"metrics":["721","+160.0%","13.9","+2.2%","59%","1.29","+1.5 / +2.2 / +2.8%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+4.8% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","+0.5% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","40.8% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":5,"label":{"ko":"YZ + F− (펀딩 −0.03% 이하)","en":"YZ + F− (funding ≤ −0.03%)"},"metrics":["187","+74.4%","3.6","+4.0%","64%","1.58","+4.2 / +4.1 / +3.7%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+8.2% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","-1.8% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","16.8% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":6,"label":{"ko":"YZ + 펀딩 과열 (+0.01% 이상)","en":"YZ + hot funding (≥ +0.01%)"},"metrics":["87","-4.3%","1.7","-0.5%","56%","0.94","-1.0 / -3.8 / +4.0%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+2.8% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","+0.2% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","28.5% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]},{"id":7,"label":{"ko":"권장 조건 조합: XYZ+F 또는 YZ+F−","en":"Suggested set: XYZ+F or YZ+F−"},"metrics":["220","+99.9%","4.3","+4.5%","65%","1.68","+2.8 / +4.3 / +5.1%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","직전 6시간 최고가 대비 −7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x"],["F","진입 시점 직전 펀딩비 (1bp = 0.01%) / last funding rate before entry (1bp = 0.01%)"],["청산 / Exit","손절 +20%, 익절 −30%, 최대 72시간 / stop +20%, target −30%, max 72h"],["72시간 보유 평균 / 72h-hold mean","+9.9% (손절 없음, 최악 거래는 청산 위험 / no stop; worst trades risk liquidation)"],["펀딩 반영 평균 / Mean after funding (upper bound)","-0.4% — 진입 시 펀딩이 72시간 내내 유지된다고 가정 / assumes entry funding persists 72h"],["최대 낙폭 / Max DD","15.5% (거래당 자본 10%)"],["데이터 / Data","Bybit USDT 무기한 선물 1시간봉·펀딩 이력, 2025-11-28~2026-11-25 / Bybit USDT perps hourly + funding history"]]}],"performance":{"headers":{"ko":["거래","누적 수익(10%/거래)","주당 신호","평균 거래","승률","PF","연간 3등분 평균"],"en":["Trades","Cumulative (10%/trade)","Signals / week","Mean trade","Win rate","PF","Mean by year-third"]}},"charts":["/charts/dog-fr-equity.svg","/charts/dog-fr-combos.svg","/charts/dog-fr-buckets.svg","/charts/dog-fr-weekly.svg"],"captions":["Cumulative return, 1 year — XYZ / XYZ+F / YZ+F− / suggested set","Mean trade by tag combination (n under each label)","Funding rate at entry vs mean trade — XYZ and YZ","Weekly signals of the suggested set (green = 3 or more)"],"files":[["요약 (한/영)","Summary (KO/EN)","/assets/dog-short-fr-1y-2026-11-28/SUMMARY.md"],["신호 목록 (272건)","Signal list (272)","/assets/dog-short-fr-1y-2026-11-28/trades.csv"]]},
  {"id":"dog-short-xyz","date":"2026-11-28","customPerformance":true,"timeframe":"1h / 72h maximum","marketLabel":"Bybit USDT perpetuals · Dog short tags","name":{"ko":"Dog · 알트코인 숏 XYZ 태그 백테스트","en":"Dog · Altcoin Short XYZ Tag Backtest"},"desc":{"ko":"급등 후 꺾이는 코인을 숏하는 3개 태그(X 급등, Y 눌림, Z 거래량)의 조합을 비교했습니다. 455개 조합을 시험한 사후 선택 결과이며 독립 검증이나 실전 승격이 아닙니다.","en":"Compares three short-side tags (X surge, Y pullback, Z volume) on altcoins that spike and roll over. Selected after testing 455 combinations; not independent validation or a deployable edge."},"status":{"ko":"XYZ 세 태그가 동시에 켜질 때만 양수(53건, 승률 77%, 평균 +9.95%). 두 태그만 겹친 XY·XZ·YZ는 본전 또는 손실입니다. 슬리피지·펀딩비·청산 제외, 투자 권유 아님.","en":"Only the three-tag overlap was positive (53 trades, 77% win, +9.95% mean). Two-tag overlaps were flat or negative. Excludes slippage, funding and liquidation. Not investment advice."},"configs":[{"id":1,"label":{"ko":"XYZ · 손절20/익절30/72h","en":"XYZ · SL20 / TP30 / 72h"},"metrics":["53","+52.72%","3.7","+9.95%","77%","3.19","+8.45% → +12.42%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","종가의 직전 6시간 최고가 대비 수익률이 -7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x the 24h before"],["진입 / Entry","신호 다음 정시 시가 숏 / short at next hourly open"],["청산 / Exit","손절 +20%, 익절 -30%, 최대 72시간 / stop +20%, target -30%, max 72h"],["최대 낙폭 / Max DD","4.0% (거래당 자본 10%)"],["비용 / Friction","왕복 0.12% · 슬리피지·펀딩비·청산 제외 / 0.12% round trip; no slippage, funding or liquidation"],["데이터 / Data","Bybit USDT 선물 1시간봉 839종목 · 2026-08-21~11-20 / Bybit USDT perps, 839 symbols"]]},{"id":2,"label":{"ko":"XYZ · 72시간 보유(손절 없음)","en":"XYZ · Hold 72h, no stop"},"metrics":["53","+68.71%","3.7","+12.96%","83%","5.09","+13.41% → +12.23%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","종가의 직전 6시간 최고가 대비 수익률이 -7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x the 24h before"],["진입 / Entry","신호 다음 정시 시가 숏 / short at next hourly open"],["청산 / Exit","72시간 후 종가 청산, 손절 없음 / close after 72h, no stop"],["최악 거래 / Worst","최악 -73% — 증거금 초과 손실·청산 위험 / liquidation risk"],["비용 / Friction","왕복 0.12% · 슬리피지·펀딩비·청산 제외 / 0.12% round trip; no slippage, funding or liquidation"],["데이터 / Data","Bybit USDT 선물 1시간봉 839종목 · 2026-08-21~11-20 / Bybit USDT perps, 839 symbols"]]},{"id":3,"label":{"ko":"XY · 손절20/익절30/72h","en":"XY · SL20 / TP30 / 72h"},"metrics":["13","-9.35%","0.9","-7.19%","31%","0.48","-7.01% → -7.60%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","종가의 직전 6시간 최고가 대비 수익률이 -7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x the 24h before"],["진입 / Entry","신호 다음 정시 시가 숏 / short at next hourly open"],["청산 / Exit","손절 +20%, 익절 -30%, 최대 72시간 / stop +20%, target -30%, max 72h"],["비용 / Friction","왕복 0.12% · 슬리피지·펀딩비·청산 제외 / 0.12% round trip; no slippage, funding or liquidation"],["데이터 / Data","Bybit USDT 선물 1시간봉 839종목 · 2026-08-21~11-20 / Bybit USDT perps, 839 symbols"]]},{"id":4,"label":{"ko":"XZ · 손절20/익절30/72h","en":"XZ · SL20 / TP30 / 72h"},"metrics":["160","+4.44%","11.2","+0.28%","52%","1.03","-1.63% → +3.38%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","종가의 직전 6시간 최고가 대비 수익률이 -7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x the 24h before"],["진입 / Entry","신호 다음 정시 시가 숏 / short at next hourly open"],["청산 / Exit","손절 +20%, 익절 -30%, 최대 72시간 / stop +20%, target -30%, max 72h"],["비용 / Friction","왕복 0.12% · 슬리피지·펀딩비·청산 제외 / 0.12% round trip; no slippage, funding or liquidation"],["데이터 / Data","Bybit USDT 선물 1시간봉 839종목 · 2026-08-21~11-20 / Bybit USDT perps, 839 symbols"]]},{"id":5,"label":{"ko":"YZ · 손절20/익절30/72h","en":"YZ · SL20 / TP30 / 72h"},"metrics":["76","+14.00%","5.3","+1.84%","57%","1.22","+5.19% → -3.01%"],"rules":[["X","24h +30% 이상 · 7일 고점 10% 이내 / 24h gain ≥30%, within 10% of 7D high"],["Y","종가의 직전 6시간 최고가 대비 수익률이 -7% 이하 / ≥7% below 6h high"],["Z","직전 24h 거래대금 ≥ 그 전 24h의 2배 / prior-24h volume ≥2x the 24h before"],["진입 / Entry","신호 다음 정시 시가 숏 / short at next hourly open"],["청산 / Exit","손절 +20%, 익절 -30%, 최대 72시간 / stop +20%, target -30%, max 72h"],["비용 / Friction","왕복 0.12% · 슬리피지·펀딩비·청산 제외 / 0.12% round trip; no slippage, funding or liquidation"],["데이터 / Data","Bybit USDT 선물 1시간봉 839종목 · 2026-08-21~11-20 / Bybit USDT perps, 839 symbols"]]}],"performance":{"headers":{"ko":["거래","누적 수익(10%/거래)","주당 신호","평균 거래","승률","PF","앞 60% → 뒤 40%"],"en":["Trades","Cumulative (10%/trade)","Signals / week","Mean trade","Win rate","PF","First 60% → last 40%"]}},"charts":["/charts/dog-equity.svg","/charts/dog-combos.svg","/charts/dog-weekly.svg"],"captions":["XYZ cumulative return · 53 trades · +52.7% (SL/TP) vs +68.7% (hold 72h)","Mean trade return by tag combination","XYZ signals per week · average 3.7"],"files":[["요약 (한/영)","Summary (KO/EN)","/assets/dog-short-xyz-2026-11-28/SUMMARY.md"],["XYZ 거래 목록 (53건)","XYZ trade list (53)","/assets/dog-short-xyz-2026-11-28/trades-xyz.csv"]]},
{"id":"cat3-tag-performance","date":"2026-09-01","customPerformance":true,"timeframe":"6h / 48h","marketLabel":"Cat3 fixed tags","name":{"ko":"Catching Cat 3 · 6시간/48시간 태그 성과","en":"Catching Cat 3 · 6h/48h Tag Performance"},"desc":{"ko":"BC·S 등 승인한 7개 태그의 양수 평균 순수익 결과. 재사용된 과거 이력의 신호 통계이며 포트폴리오 성과나 독립 OOS 검증이 아닙니다.","en":"Positive mean net returns for seven approved tags, including BC and S. Reused-history signal statistics, not portfolio performance or independent OOS validation."},"status":{"ko":"S는 selected와 다른 고정 태그입니다. CVD 정책의 검증된 개선은 입증되지 않았습니다. 수치는 원본 보고서의 반올림 값입니다.","en":"S is a separate fixed tag, not selected. Validated CVD improvement was not established. Values are rounded as in the source report."},"configs":[{"id":1,"label":{"ko":"A · 6h","en":"A · 6h"},"metrics":["1660","+0.02%","44.10%","55.90%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":2,"label":{"ko":"B · 6h","en":"B · 6h"},"metrics":["1317","+0.18%","49.28%","50.72%"],"rules":[["태그 / Tag","7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":3,"label":{"ko":"AB · 6h","en":"AB · 6h"},"metrics":["502","+0.08%","47.61%","52.39%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":4,"label":{"ko":"AC · 6h","en":"AC · 6h"},"metrics":["897","+0.09%","44.59%","55.41%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":5,"label":{"ko":"BC · 6h","en":"BC · 6h"},"metrics":["666","+0.26%","50.30%","49.70%"],"rules":[["태그 / Tag","7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":6,"label":{"ko":"ABC · 6h","en":"ABC · 6h"},"metrics":["339","+0.12%","48.97%","51.03%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":7,"label":{"ko":"S · 6h","en":"S · 6h"},"metrics":["278","+0.70%","59.71%","40.29%"],"rules":[["태그 / Tag","0.055992955528061696 < logReturn14D ≤ 0.11464563343350571 AND logReturn6H ≤ 0.027699706688823548"],["청산 / Exit","6h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":8,"label":{"ko":"A · 48h","en":"A · 48h"},"metrics":["1630","+0.74%","51.72%","48.28%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":9,"label":{"ko":"B · 48h","en":"B · 48h"},"metrics":["1297","+1.66%","51.43%","48.57%"],"rules":[["태그 / Tag","7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":10,"label":{"ko":"AB · 48h","en":"AB · 48h"},"metrics":["491","+1.12%","52.95%","47.05%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":11,"label":{"ko":"AC · 48h","en":"AC · 48h"},"metrics":["873","+0.96%","54.41%","45.59%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":12,"label":{"ko":"BC · 48h","en":"BC · 48h"},"metrics":["656","+2.34%","54.57%","45.43%"],"rules":[["태그 / Tag","7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":13,"label":{"ko":"ABC · 48h","en":"ABC · 48h"},"metrics":["329","+1.46%","54.71%","45.29%"],"rules":[["태그 / Tag","6H 로그수익 하위 20% / lowest discovery quintile of 6H log return AND 7D BTC 상대 로그수익 하위 20% / lowest discovery quintile of BTC-relative return AND 베이스 폭 하위 20% / lowest discovery quintile of base width"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]},{"id":14,"label":{"ko":"S · 48h","en":"S · 48h"},"metrics":["274","+2.52%","62.04%","37.96%"],"rules":[["태그 / Tag","0.055992955528061696 < logReturn14D ≤ 0.11464563343350571 AND logReturn6H ≤ 0.027699706688823548"],["청산 / Exit","48h fixed holding; no stop or take-profit"],["비용 / Costs","0.20% round trip; funding excluded"],["해석 / Interpretation","사후 신호 통계 / Retrospective signal statistics, not portfolio returns"]]}],"performance":{"headers":{"ko":["신호 수","평균 순수익","승률","종료 손실률"],"en":["Signals","Mean net","Win rate","Terminal loss"]}},"charts":["/charts/cat3-tag-mean.svg","/charts/cat3-tag-winrate.svg"],"captions":["태그별 신호당 평균 순수익 (6h·48h 보유) / Mean net return per signal by tag. 겹치는 신호의 통계이며 포트폴리오 자산 곡선이 아닙니다 / Overlapping-signal statistics, not a portfolio equity curve","태그별 승률 / Win rate by tag (50% 기준선 / 50% line)"],"chartsTitle":{"ko":"태그별 성과 그래프","en":"Tag performance charts"},"files":[["태그 보고서","Tag report","/assets/cat3-tags/README.md"],["태그 성능 CSV","Tag metrics CSV","/assets/cat3-tags/summary.csv"]]},
  {
    id: 'cat3-qualified-fixed-policies',
    date: '2026-09-01',
    customPerformance: true,
    timeframe: '1h / 48h maximum',
    marketLabel: 'Binance USD-M futures · Cat3 B-filter',
    name: { ko: 'Catching Cat 3 · 검증 기준을 통과한 고정 정책', en: 'Catching Cat 3 · Qualified Fixed Policies' },
    desc: { ko: '고정된 전체 기간 진단 기준을 통과한 B 필터 정책 12개입니다. 사후 관찰 결과이며, 워크포워드로 사전 선택된 실전 후보가 아닙니다.', en: 'Twelve B-filter policies that passed the frozen full-period diagnostic gate. These are post-hoc observations, not walk-forward-selected deployable candidates.' },
    status: { ko: '양수·최소 거래·실패율·정체 손실 기준을 모두 통과한 12개만 포함 · 왕복 0.20% 비용 반영 · funding 및 실제 체결 충격 제외', en: 'Only 12 policies passing return, trade-count, failure-rate, and stagnant-loss gates · 0.20% modeled round-trip friction · funding and live impact excluded' },
    configs: cat3QualifiedFixed,
    performance: { headers: { ko: ['거래', '순수익', '최대 낙폭', '평균 거래', '승률', 'PF', '노출'], en: ['Trades', 'Net return', 'Max DD', 'Mean trade', 'Win rate', 'PF', 'Exposure'] } },
    charts: [],
    captions: [],
    policyPnlTotals: ["+55,177.74", "+67,268.17", "+32,361.78", "+42,595.58", "+10,182.58", "+18,086.27", "+29,745.23", "+35,119.31", "+31,392.04", "+50,753.35", "+10,488.69", "+19,988.05"],
    policyPnl: ['hold48', 'fixed5', 'atr2', 'atr3', 'structure', 'stalled'].flatMap((exit) =>
      ['shortlist', 'filterfirst'].map((rank) => `/assets/catching-cat3-qualified-fixed-2026-10-31/pnl-realized-B-${exit}-${rank}.png`)),
    files: [
      ['통과 정책 요약', 'Qualified-policy summary', '/assets/catching-cat3-qualified-fixed-2026-10-31/SUMMARY.md'],
      ['B Hold48 Shortlist 거래', 'B Hold48 Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-hold48-shortlist.csv'],
      ['B Hold48 Filter-first 거래', 'B Hold48 Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-hold48-filterfirst.csv'],
      ['B Fixed5 Shortlist 거래', 'B Fixed5 Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-fixed5-shortlist.csv'],
      ['B Fixed5 Filter-first 거래', 'B Fixed5 Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-fixed5-filterfirst.csv'],
      ['B ATR2 Shortlist 거래', 'B ATR2 Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-atr2-shortlist.csv'],
      ['B ATR2 Filter-first 거래', 'B ATR2 Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-atr2-filterfirst.csv'],
      ['B ATR3 Shortlist 거래', 'B ATR3 Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-atr3-shortlist.csv'],
      ['B ATR3 Filter-first 거래', 'B ATR3 Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-atr3-filterfirst.csv'],
      ['B Structure Shortlist 거래', 'B Structure Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-structure-shortlist.csv'],
      ['B Structure Filter-first 거래', 'B Structure Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-structure-filterfirst.csv'],
      ['B Stalled Shortlist 거래', 'B Stalled Shortlist trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-stalled-shortlist.csv'],
      ['B Stalled Filter-first 거래', 'B Stalled Filter-first trades', '/assets/catching-cat3-qualified-fixed-2026-10-31/trades-B-stalled-filterfirst.csv'],
    ],
  },
  {
    id: 'cat3-walk-forward-quality',
    date: '2026-09-01',
    customPerformance: true,
    timeframe: '1h / 48h',
    marketLabel: '638 Binance USD-M futures contracts',
    name: { ko: 'Catching Cat 3 · 실패율 감소 워크포워드 연구', en: 'Catching Cat 3 · Low-Failure Walk-Forward' },
    desc: {
      ko: '시간순 외부 검증 구간에서 선택된 양의 수익 포트폴리오입니다. 실패한 후보와 음수 결과는 이 리포트에 포함하지 않았습니다.',
      en: 'A positive-return portfolio selected on chronological outer-test segments. Failed candidates and negative results are intentionally excluded from this report.',
    },
    status: {
      ko: '483건 · 수수료·슬리피지 0.20% 반영 후 +21.77% · PF 1.26 · 자금조달비와 실제 체결 충격은 미반영',
      en: '483 trades · +21.77% after 0.20% modeled friction · PF 1.26 · funding and live market impact excluded',
    },
    configs: cat3Quality,
    performance: { headers: ['Trades', 'Net return', 'Max DD', 'Mean trade', 'PF'] },
    charts: ['/assets/catching-cat3-quality-2026-10-31/pnl-realized.png'],
    captions: ['선택된 정책의 청산 원장 483건을 UTC 청산일 기준으로 합산한 실현손익(+21,770.19 USDT)입니다. 미청산 평가손익은 제외하므로 표의 시간별 평가손익 기준 최대 낙폭과는 다른 시리즈입니다. / Realized PnL from 483 selected-policy trades, grouped by UTC exit date (+21,770.19 USDT). Excludes unrealized PnL and is not the hourly marked equity series used for max drawdown.'],
    files: [
      ['양의 결과 요약', 'Positive-result summary', '/assets/catching-cat3-quality-2026-10-31/SUMMARY.md'],
      ['전략 및 실행 가정', 'Strategy and execution assumptions', '/assets/catching-cat3-quality-2026-10-31/EXECUTION.md'],
      ['선택된 거래 원장', 'Selected trade ledger', '/assets/catching-cat3-quality-2026-10-31/trades-selected.csv'],
      ['워크포워드 러너', 'Walk-forward runner', '/assets/catching-cat3-quality-2026-10-31/cat3-quality-run.cjs'],
      ['검증 테스트', 'Validation tests', '/assets/catching-cat3-quality-2026-10-31/cat3-quality.test.cjs'],
    ],
  },
  {
    id: 'daily-w-pattern-neckline-retest-2026-08-16', date: '2026-08-16', multiAsset: true, timeframe: 'Daily',
    marketLabel: 'BTCUSDT / ETHUSDT / SOLUSDT / PEPEUSDT / DOGEUSDT',
    name: { ko: '일봉 W 패턴 넥라인 리테스트', en: 'Daily W-Pattern Neckline Retest' },
    desc: {
      ko: '일봉 지지구간에서 형성된 W 패턴이 넥라인을 돌파한 뒤, 리테스트를 확인하고 다음 일봉 시가에 진입하는 전략의 과거 인샘플 기계적 백테스트입니다. 투자 자문이 아닙니다.',
      en: 'Historical in-sample mechanical backtest of entering at the next daily open after a support-qualified W breaks out and retests its neckline. This is not financial advice.',
    },
    status: {
      ko: '70건 거래 · +27.18 순 R · +29.53% · PF 2.01 · 최대 종가 자산 낙폭 7.18%. 과거 인샘플 기계적 연구 결과로, 투자 자문이 아닙니다.',
      en: '70 trades · +27.18 net R · +29.53% · PF 2.01 · max drawdown 7.18%. Historical in-sample mechanical research; not financial advice.',
    },
    configs: dailyWPattern,
    customRules: [
      { label: { ko: '일봉 피봇', en: 'Daily pivots' }, value: { ko: '좌우 각 3개 캔들, 세 번째 우측 캔들 후 확정', en: 'Three candles left and right; confirmed after the third right candle' } },
      { label: { ko: '선행 지지선', en: 'Pre-existing support' }, value: { ko: '2% 이내의 이전 확정 피봇 저점 최소 2개', en: 'At least two earlier confirmed pivot lows within 2%' } },
      { label: { ko: 'W 저점', en: 'W troughs' }, value: { ko: '5–60봉 간격, 서로 3% 이내', en: '5–60 bars apart and within 3% of each other' } },
      { label: { ko: '돌파', en: 'Breakout' }, value: { ko: '60봉 이내 중간 고점 넥라인 상향 첫 종가', en: 'First close above the intervening-high neckline within 60 bars' } },
      { label: { ko: '리테스트', en: 'Retest' }, value: { ko: '30봉 이내 ±1% 넥라인 구간을 터치하고 넥라인 이상에서 종가한 첫 캔들', en: 'First later candle intersecting the ±1% neckline band and closing at or above it, within 30 bars' } },
      { label: { ko: '진입', en: 'Entry' }, value: { ko: '다음 일봉 시가', en: 'Next daily open' } },
      { label: { ko: '리스크 관리', en: 'Risk management' }, value: { ko: '더 낮은 저점 1% 아래 손절, 1R 도달 다음 캔들부터 본전, 2R 목표, 60봉 시간 청산', en: 'Stop 1% below the lower trough, breakeven after 1R starting next candle, 2R target, 60-bar time exit' } },
      { label: { ko: '비용 및 사이징', en: 'Costs and sizing' }, value: { ko: '진입·청산 각 10bp, 진입당 포트폴리오 리스크 1%', en: '10 bps each side and 1% portfolio risk per entry' } },
    ],
    charts: ['/charts/daily-w-pattern-equity-2026-08-16.png', '/charts/daily-w-pattern-drawdown-2026-08-16.png', '/charts/daily-w-pattern-assets-2026-08-16.png', '/charts/daily-w-pattern-sensitivity-2026-08-16.png'],
    captions: ['Combined closed-equity curve', 'Combined closed-equity drawdown', 'Independent per-asset net R', 'Sensitivity robustness across 27 variants'],
    files: [
      ['연구 요약', 'Research summary', '/assets/daily-w-pattern-neckline-retest-2026-08-16/SUMMARY.md'],
      ['기준 결과', 'Baseline summary', '/assets/daily-w-pattern-neckline-retest-2026-08-16/baseline_summary.csv'],
      ['민감도 결과', 'Sensitivity summary', '/assets/daily-w-pattern-neckline-retest-2026-08-16/sensitivity_summary.csv'],
      ['거래 원장', 'Trade ledger', '/assets/daily-w-pattern-neckline-retest-2026-08-16/trades.csv'],
      ['고정 설정', 'Frozen configuration', '/assets/daily-w-pattern-neckline-retest-2026-08-16/config.json'],
      ['패키지 실행기', 'Packaged runner', '/assets/daily-w-pattern-neckline-retest-2026-08-16/backtest/run_backtest.py'],
    ],
  },
  {
    id: 'daily-support-bounce', date: '2026-08-03',
    name: { ko: '일봉 지지선 강세 캔들 연구', en: 'Daily Support Bullish Candle' },
    desc: { ko: '기본 BTC/ETH 일봉 지지선 반등 연구입니다.', en: 'Original BTC/ETH daily support-bounce study.' },
    status: { ko: '공통 60% 승률 조건을 만족하는 조합은 찾지 못했습니다.', en: 'No common configuration met the 60% win-rate condition.' },
    configs: baseline,
    charts: ['/charts/config-5016-btc-equity.png', '/charts/config-5016-eth-equity.png'],
    captions: ['BTCUSDT · 18 trades · +0.07R · PF 1.09', 'ETHUSDT · 11 trades · +0.42R · PF 1.66'],
    files: [['전략 README', 'Strategy README', '/assets/daily-support-bounce/README.md'], ['백테스트 엔진', 'Backtest engine', '/assets/daily-support-bounce/btc_support_backtest.py'], ['결과 요약', 'Result summary', '/assets/daily-support-bounce/SUMMARY.md']],
  },
  {
    id: 'daily-support-variants', date: '2026-08-03',
    name: { ko: '지지선 강세 캔들 변형 연구', en: 'Support Bullish Candle · Sweep-Reclaim Study' },
    desc: { ko: '강한 종가, 불리시 엔골핑, 지지선 하향 스윕 후 회복 변형을 2024년 이후 보류 구간에서 비교했습니다.', en: 'Compared strong-close, bullish-engulfing, and sweep-reclaim variants on the 2024+ holdout.' },
    status: { ko: '최선의 균형 후보는 #21입니다. BTC 38.5%, ETH 50.0% 승률로 60% 목표에는 미달합니다.', en: 'Best balanced candidate: #21. BTC 38.5% and ETH 50.0% win rates do not meet the 60% target.' },
    configs: variants,
    charts: ['/charts/support-variants-sweep-21-btc.png', '/charts/support-variants-sweep-21-eth.png'],
    captions: ['BTCUSDT · 13 trades · +0.47R · PF 1.76', 'ETHUSDT · 14 trades · +0.96R · PF 2.92'],
    files: [['연구 요약', 'Research summary', '/assets/daily-support-variants-2026-08-03/SUMMARY.md'], ['변형 백테스트 코드', 'Variant backtest code', '/assets/daily-support-variants-2026-08-03/research_support_variants.py'], ['백테스트 엔진', 'Backtest engine', '/assets/daily-support-variants-2026-08-03/btc_support_backtest.py'], ['설정 그리드', 'Configuration grid', '/assets/daily-support-variants-2026-08-03/config_grid.csv'], ['개발 구간 성과', 'Development metrics', '/assets/daily-support-variants-2026-08-03/development_metrics.csv'], ['보류 구간 성과', 'Holdout metrics', '/assets/daily-support-variants-2026-08-03/holdout_metrics.csv'], ['#21 BTC 거래', '#21 BTC trades', '/assets/daily-support-variants-2026-08-03/sweep_reclaim_21_btc_trades.csv'], ['#21 ETH 거래', '#21 ETH trades', '/assets/daily-support-variants-2026-08-03/sweep_reclaim_21_eth_trades.csv']],
  },
  {
    id: 'pepe-fixed-sweep-reclaim', date: '2026-08-04', multiAsset: true,
    name: { ko: 'PEPE · Sweep-Reclaim 고정 조합', en: 'PEPE · Fixed Sweep-Reclaim Configurations' },
    desc: { ko: 'BTC·ETH에서 정한 #21, #20, #29를 재최적화 없이 PEPE·SOL·XRP·LINK·ADA·AVAX에 그대로 적용한 보류구간 검증입니다.', en: 'Applied BTC/ETH-selected #21, #20, and #29 to PEPE, SOL, XRP, LINK, ADA, and AVAX without asset-specific re-optimization.' },
    status: { ko: '자산별 편차가 큽니다. LINK는 양의 기대값이지만 XRP는 모든 조합에서 음수이며, PEPE도 채택 근거가 없습니다.', en: 'Results vary materially by asset. LINK is positive, while XRP is negative in every configuration and PEPE does not support adoption.' },
    configs: pepe,
    charts: ['/charts/link-sweep-21-equity.png', '/charts/link-sweep-21-r-distribution.png'],
    captions: ['LINKUSDT · #21 equity curve · 2024+ holdout', 'LINKUSDT · #21 net R distribution'],
    files: [['PEPE 결과 요약', 'PEPE result summary', '/assets/pepe-sweep-reclaim-2026-08-04/SUMMARY.md'], ['PEPE 백테스트 코드', 'PEPE backtest code', '/assets/pepe-sweep-reclaim-2026-08-04/backtest_pepe_sweep_configs.py'], ['알트코인 결과 요약', 'Altcoin result summary', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/SUMMARY.md'], ['알트코인 백테스트 코드', 'Altcoin backtest code', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/backtest_alt_sweep_configs.py'], ['알트코인 보류 구간 성과', 'Altcoin holdout metrics', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/holdout_metrics.csv'], ['#21 PEPE 거래', '#21 PEPE trades', '/assets/pepe-sweep-reclaim-2026-08-04/sweep_reclaim_21_pepe_trades.csv'], ['#21 LINK 거래', '#21 LINK trades', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/sweep_reclaim_21_linkusdt_trades.csv'], ['#20 LINK 거래', '#20 LINK trades', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/sweep_reclaim_20_linkusdt_trades.csv'], ['#29 LINK 거래', '#29 LINK trades', '/assets/pepe-sweep-reclaim-2026-08-04/altcoins/sweep_reclaim_29_linkusdt_trades.csv']],
  },
  {
    id: 'four-hour-fixed-sweep-reclaim', date: '2026-08-04', multiAsset: true, timeframe: '4h',
    name: { ko: '4시간 · Sweep-Reclaim 고정 조합', en: '4-Hour · Fixed Sweep-Reclaim Configurations' },
    desc: { ko: '일봉 연구에서 고른 #21·#20·#29를 재최적화 없이 4시간봉 BTC·ETH·PEPE·XRP·SOL·ADA·AVAX·LINK에 적용했습니다.', en: 'Applied daily-study #21, #20, and #29 to 4-hour BTC, ETH, PEPE, XRP, SOL, ADA, AVAX, and LINK without re-optimization.' },
    status: { ko: '#29가 가장 강했지만 ETH·AVAX·XRP는 음수입니다. 공통 자산 엣지로 채택하기에는 자산별 편차가 큽니다.', en: '#29 is strongest, but ETH, AVAX, and XRP remain negative. Cross-asset dispersion is too large for a universal edge claim.' },
    configs: fourHour,
    charts: ['/charts/four-hour-link-29-equity.png', '/charts/four-hour-link-29-r-distribution.png'],
    captions: ['LINKUSDT · 4h #29 equity curve · 2024+ holdout', 'LINKUSDT · 4h #29 net R distribution'],
    files: [['결과 요약', 'Result summary', '/assets/four-hour-sweep-reclaim-2026-08-04/SUMMARY.md'], ['4시간 백테스트 코드', '4-hour backtest code', '/assets/four-hour-sweep-reclaim-2026-08-04/backtest_4h_fixed_sweep.py'], ['설정 그리드', 'Configuration grid', '/assets/four-hour-sweep-reclaim-2026-08-04/config_grid.csv'], ['보류 구간 성과', 'Holdout metrics', '/assets/four-hour-sweep-reclaim-2026-08-04/holdout_metrics.csv'], ['#29 BTC 거래', '#29 BTC trades', '/assets/four-hour-sweep-reclaim-2026-08-04/sweep_reclaim_29_btcusdt_trades.csv'], ['#29 LINK 거래', '#29 LINK trades', '/assets/four-hour-sweep-reclaim-2026-08-04/sweep_reclaim_29_linkusdt_trades.csv'], ['#29 ADA 거래', '#29 ADA trades', '/assets/four-hour-sweep-reclaim-2026-08-04/sweep_reclaim_29_adausdt_trades.csv'], ['#29 PEPE 거래', '#29 PEPE trades', '/assets/four-hour-sweep-reclaim-2026-08-04/sweep_reclaim_29_pepeusdt_trades.csv']],
  },
  {
    id: 'four-hour-fixed-sweep-reclaim-2r', date: '2026-08-04', multiAsset: true, timeframe: '4h',
    name: { ko: '4시간 · Sweep-Reclaim 고정 조합 · 2R', en: '4-Hour · Fixed Sweep-Reclaim Configurations · 2R' },
    desc: { ko: '#20·#21·#29의 나머지 규칙은 유지하고 목표 익절만 3R에서 2R로 낮춘 재검증입니다.', en: 'Re-tested #20, #21, and #29 with every rule unchanged except the profit target, reduced from 3R to 2R.' },
    status: { ko: 'PEPE #29가 +0.17R로 가장 높고 ADA #29가 뒤를 잇습니다. ETH·AVAX·XRP는 모든 조합에서 음수입니다.', en: 'PEPE #29 is highest at +0.17R, followed by ADA #29. ETH, AVAX, and XRP are negative in every configuration.' },
    configs: fourHour2r,
    charts: ['/charts/four-hour-2r-pepe-29-equity.png', '/charts/four-hour-2r-pepe-29-r-distribution.png'],
    captions: ['PEPEUSDT · 4h #29 · 2R equity curve · 2024+ holdout', 'PEPEUSDT · 4h #29 · 2R net R distribution'],
    files: [['결과 요약', 'Result summary', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/SUMMARY.md'], ['4시간 2R 백테스트 코드', '4-hour 2R backtest code', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/backtest_4h_fixed_sweep_2r.py'], ['설정 그리드', 'Configuration grid', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/config_grid.csv'], ['보류 구간 성과', 'Holdout metrics', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/holdout_metrics.csv'], ['#29 PEPE 거래', '#29 PEPE trades', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/sweep_reclaim_29_pepeusdt_trades.csv'], ['#29 ADA 거래', '#29 ADA trades', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/sweep_reclaim_29_adausdt_trades.csv'], ['#29 BTC 거래', '#29 BTC trades', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/sweep_reclaim_29_btcusdt_trades.csv'], ['#29 LINK 거래', '#29 LINK trades', '/assets/four-hour-sweep-reclaim-2r-2026-08-04/sweep_reclaim_29_linkusdt_trades.csv']],
  },
{
  id: "btc-panic-dip-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "시장 동반 급락 반등 롱", en: "Market-Wide Panic Dip Long" },
  desc: {
    ko: "개별 코인이 하루 사이 큰 폭으로 떨어지고, 동시에 시장의 대표 지표인 비트코인도 함께 급락하는 공포 상황에서만 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 성과는 여러 주요 코인에 동일한 규칙과 비중을 적용한 포트폴리오의 평균이며, 특정 코인만 골라낸 결과가 아닙니다. 현재의 주요 코인 목록을 과거 데이터에 적용한 시험이라는 한계가 있습니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long only when a coin drops sharply over a day and the whole market (Bitcoin) is crashing at the same time, exiting within a fixed time cap. Results are an equal-weight portfolio average across several major coins, not a cherry-picked coin. One caveat: today's list of major coins was applied to older data. Backtest research only; no live execution."
  },
  status: {
    ko: "월평균 수익률은 +2.82%, 중앙값은 +1.65%였습니다. 거래 비용을 두 배로 적용해도 월평균은 +2.34%였고, 월 중앙값도 양수였습니다. 다만 거래가 드뭅니다(전체 날짜의 약 26%에만 거래). 2026년 비교 구간의 월평균 +0.96%는 장기 평균보다 낮습니다. 무작위 진입 기준선(자체 계산 -1.09%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없으므로 현재 수익성이 확인된 전략이 아니라 과거 데이터에서 양수였던 후보입니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical monthly mean was +2.82%, and the median was +1.65%. Under doubled costs the mean stayed positive at +2.34%, and the monthly median stayed positive. Trading is sparse, though: active on only about 26% of days. The 2026 comparison window averaged +0.96% per month, below the long-run mean. It beats the random-entry baseline (self-computed -1.09%). With no out-of-sample or live validation, this is a candidate that was positive in historical data, not a proven or currently profitable strategy. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 5,968건", en: "Single portfolio rule · 5,968 trades" },
    metrics: ["+2.82% / +1.65%", "59.2% / 1.51", "-19.3%", "하루 평균 2.36건 · 거래일 26% / 2.36 per day avg, 26% of days", "+0.96%/월 / +0.96% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "시장 전체 급락을 동반한 개별 코인 급락 / coin-level crash during a market-wide crash"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["비용 스트레스 / Cost stress", "두 배 비용에서도 과거 평균·중앙값 모두 양수 유지(구체 수치는 위 검증 결과 본문) / mean and median stayed positive at double cost (exact figures in the status text above)"],
      ["기준선 / Baseline", "무작위 진입 대비 우위(자체 계산, 외부 검산 전) / beats random-entry baseline (self-computed, unverified)"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/btc-panic-dip-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -19.3%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -19.3% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/btc-panic-dip-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "btc-panic-dip-accel-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "시장 동반 급락 반등 롱 · 가속 변형", en: "Market-Wide Panic Dip Long · Acceleration Variant" },
  desc: {
    ko: "'시장 동반 급락 반등 롱'과 같은 계열의 변형으로, 하락이 아직 가속되는 구간에서만 진입하도록 진입 조건을 하나 추가한 규칙입니다. 같은 데이터와 동일한 거래 비용을 가정해 시험했습니다. 독립적인 새 전략이 아니라 동일한 전략 계열에서 파생된 변형이라는 점이 중요합니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "A variant of the market-wide panic dip rule with one added condition: entry only while the decline is still accelerating. Same data, same cost model. Importantly, this is not an independent new strategy but an adjacent variant within the same family. Backtest research only; no live execution."
  },
  status: {
    ko: "원형과 거의 같은 성격의 결과가 나왔습니다(월평균 +2.79%, 중앙값 +2.01%, 거래 비용을 두 배로 적용한 월평균 수익률 +2.37%). 2026년 비교 구간은 +1.11%로 원형보다 약간 높았습니다. 다만 같은 계열의 인접 변형이므로 원래 전략을 독립적으로 검증한 결과가 아니고, 변형까지 포함해 시험한 설정 수가 늘어나는 만큼 다중 검정에 따른 해석상의 한계도 커집니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "Results closely mirror the base rule (+2.79% per month mean, +2.01% median, +2.37% at double cost). The 2026 comparison window came in slightly higher than the base at +1.11%. Because this is an adjacent variant of the same family, it is not independent confirmation, and each added variant increases the multiple-testing burden. No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 5,343건", en: "Single portfolio rule · 5,343 trades" },
    metrics: ["+2.79% / +2.01%", "59.6% / 1.56", "-20.0%", "하루 평균 2.12건 · 거래일 24% / 2.12 per day avg, 24% of days", "+1.11%/월 / +1.11% per month", "후보 · 동일 계열 변형 / candidate, same-family variant"],
    rules: [
      ["신호 / Signal", "시장 전체 급락 + 하락 가속 조건 / market-wide crash plus an acceleration condition"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["계열 / Family", "시장 동반 급락 반등 롱의 인접 변형, 독립 확인 아님 / adjacent variant of the panic-dip rule, not independent confirmation"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/btc-panic-dip-accel-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -20.0%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -20.0% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/btc-panic-dip-accel-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "market-dip-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "개별 급락 반등 롱", en: "Coin-Level Dip Reversal Long" },
  desc: {
    ko: "개별 코인이 하루 사이 큰 폭으로 떨어지면 시장 전체 상황과 관계없이 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. '시장 동반 급락 반등 롱'에서 시장 공포 조건을 뺀 원형입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long whenever a coin drops sharply over a day, regardless of what the broader market is doing, and exits within a fixed time cap. It is the base form of the market-wide panic dip rule with the market-panic condition removed. Backtest research only; no live execution."
  },
  status: {
    ko: "과거 평균은 양수였지만(월평균 +2.77%, 중앙값 +1.14%), 최대 낙폭은 -29.6%였고, 비용을 두 배로 올리면 2026년 비교 구간의 월평균 수익률은 +0.09%로 0에 가까워집니다. 시장 공포 조건을 추가한 변형이 중앙값과 낙폭을 모두 개선했는데, 이는 엣지가 주로 시장 전체의 패닉 구간에서 발생했다는 뜻입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical average was positive (+2.77% per month mean, +1.14% median), but the maximum drawdown was -29.6%, and under doubled costs the 2026 comparison window shrinks to +0.09%, effectively flat. The gated variant improved both the median and the drawdown, which suggests the edge came mainly from market-wide panic episodes. No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 8,296건", en: "Single portfolio rule · 8,296 trades" },
    metrics: ["+2.77% / +1.14%", "56.2% / 1.34", "-29.6%", "하루 평균 3.28건 · 거래일 57% / 3.28 per day avg, 57% of days", "+0.60%/월 / +0.60% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "개별 코인의 큰 하루 하락 / a large one-day drop in a coin"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["비용 스트레스 / Cost stress", "두 배 비용 시 2026 구간 사실상 제로(구체 수치는 위 검증 결과 본문) / 2026 window effectively flat at double cost (exact figures above)"],
      ["비교 / Comparison", "시장 공포 조건을 추가한 변형이 중앙값·낙폭 모두 개선 / gated variant improved both median and drawdown"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/market-dip-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -29.6%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -29.6% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/market-dip-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "trade-count-surge-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "거래 건수 급증 동반 급락 반등 롱", en: "Trade-Count Surge Reversal Long" },
  desc: {
    ko: "거래 금액이 아니라 체결 건수가 평소보다 급증하면서 가격이 떨어지는 구간에 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 거래 급증 중에서도 '건수' 축을 쓴 별도 시험입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long when the number of trades, not traded volume, surges beyond its usual level while price falls, and exits within a fixed time cap. It tests the trade-count axis of activity spikes separately. Backtest research only; no live execution."
  },
  status: { ko: "거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류로 이전 수치를 철회했습니다. 원시 데이터의 올바른 거래 건수 열을 사용해 다시 계산한 월평균은 +1.28%, 최악월 -10.34%, 거래 비용을 두 배로 적용한 전체 기간의 월평균 수익률 +0.83%, 2026년 비교 구간 비용 두 배 +0.38%/월입니다. 전체 달력일 기준 하루 평균 거래 건수는 2.23건이지만 진입이 발생한 날짜는 전체 기간의 40.78%입니다. 청산이 발생한 날짜의 비율은 40.18%입니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.", en: "We withdrew the original figures because the engine swapped trade count and taker-buy volume. With the raw trade-count column, the mean was +1.28% per month, the worst month was -10.34%, and the doubled-cost mean was +0.83% overall and +0.38% in the 2026 comparison window. Entries averaged 2.23 per calendar day but occurred on only 40.78% of days. Exits occurred on 40.18%. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation." },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "5,631건 · 정정 후보", en: "5,631 trades · corrected candidate" },
    metrics: ["+1.28% / +0.70%", "57.0% / 1.46", "-16.09%", "2.23건/일 · 진입일 40.78% / 2.23 per day · 40.78% entry days", "+0.84%/월", "후보 / Candidate"],
    rules: [["상태 / Status", "이전 수치 철회 후 정정 원장 산술 대조 / Prior figures withdrawn; corrected ledger arithmetic checked"]]
  }],
  charts: ["/assets/trade-count-surge-long-15m-2026-12-11/pnl-realized-corrected-2026-12-12.png"],
  captions: ["실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/trade-count-surge-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "cross-sectional-reversal-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "상대 낙폭 역추세 롱", en: "Cross-Sectional Reversal Long" },
  desc: {
    ko: "같은 시각에 여러 주요 코인의 단기 수익률을 비교해, 하락 폭이 가장 큰 종목군에 롱 포지션으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 절대 하락 폭이 아니라 다른 코인 대비 상대 낙폭을 신호로 씁니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "At each moment the rule compares short-term returns across several major coins and goes long the worst-performing group, exiting within a fixed time cap. The signal is the drop relative to peers, not the absolute drop. Backtest research only; no live execution."
  },
  status: {
    ko: "과거 평균은 양수였고(월평균 +1.59%, 중앙값 +1.04%) 두 배 비용에서도 +0.89%로 양수를 유지했습니다. 다만 거래 비용을 두 배로 적용하면 2026년 비교 구간이 -0.23%로 소폭의 음의 수익률을 기록했습니다. 다른 후보들과의 월간 수익률 상관계수가 0에 가까워 결합 포트폴리오에서 분산 효과가 나타났습니다. 무작위 진입 기준선(자체 계산 -2.27%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical average was positive (+1.59% per month mean, +1.04% median) and stayed positive at +0.89% under doubled costs. One flag: at double cost the 2026 comparison window turns slightly negative at -0.23%. Its monthly correlation with the other candidates is near zero, which added diversification value in a combined portfolio. It beats the random-entry baseline (self-computed -2.27%). No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 8,744건", en: "Single portfolio rule · 8,744 trades" },
    metrics: ["+1.59% / +1.04%", "53.0% / 1.26", "-15.4%", "하루 평균 3.46건 · 거래일 69% / 3.46 per day avg, 69% of days", "+0.25%/월 / +0.25% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "다른 코인 대비 최대 낙폭 그룹 / the worst performers relative to peer coins"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["비용 스트레스 / Cost stress", "두 배 비용 시 최근 비교 구간이 소폭 음수로 전환(구체 수치는 위 검증 결과 본문) / the recent comparison window turns slightly negative at double cost (exact figures above)"],
      ["분산 / Diversification", "다른 후보와 월간 수익률 상관이 사실상 없음 / monthly returns are essentially uncorrelated with other candidates"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/cross-sectional-reversal-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -15.4%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -15.4% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/cross-sectional-reversal-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "blended-dip-reversal",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "급락 반등 결합 포트폴리오", en: "Blended Dip-Reversal Portfolio" },
  desc: {
    ko: "이 페이지에 따로 공개한 네 가지 급락 반등 규칙(개별 급락, 매도 쏠림, 체결 급증, 상대 낙폭)을 같은 비중으로 동시에 운용했다고 가정한 결합 포트폴리오입니다. 개별 규칙보다 낙폭이 줄어드는지 보려는 목적입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "A hypothetical combined portfolio running four of the dip-reversal rules published on this page (coin-level dip, taker imbalance, trade-count surge, cross-sectional reversal) at equal weight. The goal is to see whether drawdowns shrink relative to the individual rules. Backtest research only; no live execution."
  },
  status: { ko: "구성 전략 두 개의 백테스트에서 거래 건수와 테이커 매수량을 서로 바꿔 읽은 오류가 발생해 기존 결합 포트폴리오의 성과 수치를 철회했습니다. 정정된 네 가지 구성 전략의 청산일별 손익을 동일한 비중으로 합산했습니다. 청산월 기준 월평균 +1.43%, 최악월 -4.20%, 비용 두 배 전체 +0.97%, 2026년 비교 구간 비용 두 배 +0.06%/월입니다. 동일한 데이터를 사용해 구성 전략을 선택했으며, 독립 전략으로 검증한 결과가 아닙니다. 별도 공용 자본 모형에서 30슬롯의 15분 평가 MDD는 기본 비용 -37.93%, 두 배 비용 -48.28%였고 두 배 비용에서 2026년 월평균은 -0.645%였습니다. 구성 청산 원장의 실현 MDD -8.45%는 계좌의 안정성 지표가 아닙니다. 승격하지 않았습니다. 진입·청산은 백테스트 모형이며, 2026년은 반복 사용한 비교 구간입니다. 정정 원장의 산술만 ChatGPT에서 별도로 대조했습니다.", en: "We withdrew the original blend figures after two components swapped trade count and taker-buy volume. We combined the four corrected component ledgers at equal weight on exit dates. The mean per month of exit was +1.43%, the worst month -4.20%, and the mean at doubled costs +0.97% overall and +0.06% in the 2026 comparison window. Components were selected using the same history. This blend has no independent validation. A separate 30-slot shared-capital simulation marked a -37.93% drawdown at base cost and -48.28% at double cost. The reused 2026 period averaged -0.645% monthly at doubled costs. The component-ledger -8.45% realized drawdown is not account risk. Not promoted. Fills are modeled and the 2026 comparison window was reused. ChatGPT independently checked the arithmetic on the corrected ledgers, not the signal generation." },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "정정 4개 구성 · 청산월 기준", en: "Four corrected components · by exit month" },
    metrics: ["+1.43% / +0.64%", "일별 PF / 1.65", "-8.45%", "22,733건 합계 / 22,733 component trades", "+0.42%/월", "후보 / Candidate"],
    rules: [["상태 / Status", "이전 수치 철회 후 정정 원장 산술 대조 / Prior figures withdrawn; corrected ledger arithmetic checked"]]
  }],
  charts: ["/assets/blended-dip-reversal-15m-2026-12-11/pnl-realized-corrected-2026-12-12.png", "/assets/blended-dip-reversal-15m-2026-12-11/shared-capital-marked-nav-2026-12-12.png"],
  captions: ["실현 손익만 반영한 일별 NAV. 비용 반영, 시작 1. 미청산 포지션 제외. / Daily realized-only NAV, net of modeled costs, start = 1. Excludes open positions.", "별도 공용 자본 모형의 일말 평가 NAV. 표의 낙폭은 15분 평가 기준. / Daily marked NAV for the separate shared-capital model; table drawdown uses 15-minute marks."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/blended-dip-reversal-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "alt-btc-spread-reversal-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "BTC 대비 과도한 낙폭 반등 롱", en: "BTC-Relative Spread Reversal Long" },
  desc: {
    ko: "개별 알트코인이 이틀 동안 비트코인보다 비정상적으로 많이 떨어졌을 때 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 절대 하락 폭이 아니라 시장의 기준 자산인 비트코인 대비 상대 낙폭을 신호로 씁니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균입니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long when an altcoin has fallen abnormally more than Bitcoin over two days, exiting within a fixed time cap. The signal is the drop relative to the market benchmark (Bitcoin), not the absolute drop. Results are an equal-weight portfolio average across several major coins. Backtest research only; no live execution."
  },
  status: {
    ko: "과거 평균은 양수였고(월평균 +1.98%, 중앙값 +1.63%) 두 배 비용에서도 월평균 +1.34%로 양수를 유지했습니다. 인접 설정 아홉 개 모두 양수라 특정 설정 하나에서만 나타난 결과는 아닙니다. 다만 2026년 비교 구간은 +0.26%로 장기 평균보다 낮고, 두 배 비용에서는 이 구간이 -0.18%로 소폭 음수입니다. 시장 동반 급락 계열과 월간 수익률 상관계수가 높은 편(0.65~0.77)이라 분산 효과는 제한적입니다. 무작위 진입 기준선(자체 계산 -1.42%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical average was positive (+1.98% per month mean, +1.63% median) and stayed positive at +1.34% under doubled costs. All nine neighboring settings were positive, so the result is not a single lucky configuration. However, the 2026 comparison window averaged +0.26% per month, below the long-run mean, and under doubled costs that window turns slightly negative at -0.18%. Monthly returns correlate fairly strongly (0.65-0.77) with the market-panic dip family, so diversification benefit is limited. It beats the random-entry baseline (self-computed -1.42%). No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 7,978건", en: "Single portfolio rule · 7,978 trades" },
    metrics: ["+1.98% / +1.63%", "53.8% / 1.27", "-24.1%", "하루 평균 3.16건 · 거래일 69% / 3.16 per day avg, 69% of days", "+0.26%/월 / +0.26% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "비트코인 대비 비정상적으로 큰 이틀 상대 낙폭 / an abnormally large two-day drop relative to Bitcoin"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["견고성 / Robustness", "인접 설정 전부 양수(플래토), 단일 설정 우연 아님 / all neighboring settings positive (plateau), not a single-config artifact"],
      ["비용 스트레스 / Cost stress", "두 배 비용 전체 평균은 양수, 최근 비교 구간은 소폭 음수 전환(수치는 위 본문) / overall mean positive at double cost, recent window slightly negative (figures above)"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/alt-btc-spread-reversal-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -24.1%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -24.1% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/alt-btc-spread-reversal-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "amihud-illiquidity-reversal-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "저거래량 급락 반등 롱", en: "Thin-Liquidity Drop Reversal Long" },
  desc: {
    ko: "거래량이 평소보다 적은 상태에서 가격만 크게 떨어진 경우, 즉 하락 폭 대비 거래량이 비정상적으로 적을 때 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 시장 미시구조의 유동성 특성을 활용한 시험입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long when price drops sharply on abnormally thin volume relative to the size of the move, exiting within a fixed time cap. It tests a market-microstructure (liquidity) axis. Backtest research only; no live execution."
  },
  status: {
    ko: "월평균 수익률은 +0.96%, 중앙값은 +0.62%, 최대 낙폭은 -11.0%였고 두 배 비용에서도 전체 평균 +0.70%로 양수를 유지했습니다. 다만 2026년 비교 구간은 +0.21%로 낮고, 두 배 비용에서는 그 구간이 -0.02%로 사실상 제로입니다. 엣지가 매우 작아 실제 체결 비용에 민감할 수 있습니다. 무작위 진입 기준선(자체 계산 -0.18%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical monthly mean was +0.96%, the median was +0.62%, and max drawdown was -11.0%, and the overall mean stayed positive at +0.70% under doubled costs. However, the 2026 comparison window is low at +0.21%, and under doubled costs that window is -0.02%, effectively zero. The edge is very thin and could be sensitive to real execution costs. It beats the random-entry baseline (self-computed -0.18%). No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 3,177건", en: "Single portfolio rule · 3,177 trades" },
    metrics: ["+0.96% / +0.62%", "56.4% / 1.40", "-11.0%", "하루 평균 1.26건 · 거래일 36% / 1.26 per day avg, 36% of days", "+0.21%/월 / +0.21% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "하락 폭 대비 비정상적으로 얇은 거래량 / a sharp drop on abnormally thin volume"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["낙폭 / Drawdown", "실현 손익 기준 최대 낙폭 / Max drawdown on realized PnL"],
      ["비용 스트레스 / Cost stress", "두 배 비용 전체 평균은 양수, 최근 비교 구간은 사실상 제로(수치는 위 본문) / overall mean positive at double cost, recent window effectively zero (figures above)"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/amihud-illiquidity-reversal-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -11.0%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -11.0% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/amihud-illiquidity-reversal-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "mean-distance-dip-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "평균 이탈 급락 반등 롱", en: "Mean-Distance Dip Reversal Long" },
  desc: {
    ko: "코인 가격이 단기 평균을 크게 밑돌 때 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 종가끼리 비교하는 일반적인 하락률 대신, 현재 가격이 평균 가격에서 얼마나 벗어났는지 측정하는 방식입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균입니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long when a coin's price sits abnormally far below its own short-term average price, exiting within a fixed time cap. Instead of a close-to-close return, it measures the distance between price and its average. Results are an equal-weight portfolio average across several major coins. Backtest research only; no live execution."
  },
  status: {
    ko: "월평균 수익률은 +3.01%, 중앙값은 +1.78%였습니다. 거래 비용을 두 배로 적용해도 월평균과 중앙값은 각각 +2.46%, +1.48%로 양수였고, 2026년 1~11월 비교 구간도 비용을 두 배로 올렸을 때 월평균 +0.56%였습니다. 인접 설정 아홉 개 모두 양수(평균 +1.3~3.2%)입니다. 중요한 한계: 개별 급락 반등 롱과 월간 수익률 상관이 0.90으로 매우 높아, 독립적인 새 엣지가 아니라 동일한 급락 반등 전략 계열의 변형입니다. 이 계열을 포함해 누적 약 780개의 설정을 시험한 끝에 얻은 결과라는 다중 검정에 따른 해석상의 한계가 큽니다. 무작위 진입 기준선(자체 계산 -1.36%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical monthly mean was +3.01%, and the median was +1.78%. It stays positive under doubled costs (+2.46% mean, +1.48% median), and the January to November 2026 comparison window averages +0.56% per month at doubled costs. All nine neighboring settings are positive (+1.3% to +3.2% mean). An important caveat: its monthly returns correlate 0.90 with the coin-level dip rule, so it is not an independent new edge but a different construction within the same dip-reversal family. It is also the product of roughly 780 configurations tested cumulatively, a substantial multiple-testing burden. It beats the random-entry baseline (self-computed -1.36%). No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 6,849건", en: "Single portfolio rule · 6,849 trades" },
    metrics: ["+3.01% / +1.78%", "59.0% / 1.46", "-22.1%", "하루 평균 2.71건 · 거래일 46% / 2.71 per day avg, 46% of days", "+0.93%/월 / +0.93% per month", "후보 · 실전 승격 아님 / candidate, not promoted"],
    rules: [
      ["신호 / Signal", "자기 평균 가격 대비 비정상적 하방 이탈 / price abnormally far below its own average"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["견고성 / Robustness", "인접 설정 전부 양수(플래토), 단일 설정 우연 아님 / all neighboring settings positive (plateau)"],
      ["독립성 / Independence", "개별 급락 반등 롱과 월간 상관이 매우 높음, 같은 계열의 다른 구성 / very high monthly correlation with the coin-level dip rule - same family, different construction"],
      ["비용 스트레스 / Cost stress", "두 배 비용에서도 전체·최근 구간 모두 양수 유지(수치는 위 본문) / positive overall and in the recent window even at double cost (figures above)"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/mean-distance-dip-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -22.1%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -22.1% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/mean-distance-dip-long-15m-2026-12-11/SUMMARY.md']
  ]
},
{
  id: "three-day-dip-long",
  date: '2026-12-11',
  customPerformance: true,
  timeframe: 'Intraday',
  marketLabel: 'USDT perpetuals · multi-coin portfolio · 2020-2026',
  name: { ko: "3일 누적 급락 반등 롱", en: "Three-Day Cumulative Dip Reversal Long" },
  desc: {
    ko: "코인 가격이 사흘 동안 큰 폭으로 하락했을 때 롱으로 진입해 정해진 시간 안에 청산하는 규칙입니다. 일간 하락과 주간 하락 사이의 중간 기간을 대상으로 한 시험입니다. 여러 주요 코인에 같은 규칙을 같은 비중으로 적용한 포트폴리오 평균 결과이며, 특정 코인만 골라낸 결과가 아닙니다. 백테스트 연구이며 실주문 검증은 없습니다.",
    en: "The rule goes long when a coin falls sharply on a three-day cumulative basis, exiting within a fixed time cap. It tests a horizon between the one-day and weekly dips already examined. Backtest research only; no live execution."
  },
  status: {
    ko: "과거 평균은 양수였고(월평균 +1.27%, 중앙값 +1.09%), 실현 손익 기준 최대 낙폭은 -37.5%였습니다. 2026년 비교 구간은 +0.14%로 낮고, 두 배 비용에서는 그 구간이 -0.33%로 음수입니다. 시장 동반 급락 계열과 월간 수익률 상관계수가 0.64~0.71로 높아 독립적인 엣지로 보기 어렵습니다. 무작위 진입 기준선(자체 계산 -1.61%)보다는 우위입니다. 표본 밖 검증과 실주문 검증은 없습니다. 성과 수치는 외부 재계산(GPT 코드 해석기)으로 거래 단위까지 대조되어 일치했습니다. 무작위 진입 기준선(null) 대비 우위는 자체 계산 값으로, 외부 검산이 아직 끝나지 않았습니다. 아래 수치와 그래프는 실현 손익만 반영한 시뮬레이션 결과이며, 월간 수익률은 진입 월 기준으로 묶고, 그래프와 최대 낙폭은 청산된 거래의 손익을 청산일에 기록한 값입니다. 미청산 포지션의 평가손익은 반영하지 않습니다. 83개월 동일 창(신호 없는 달은 0으로 포함), 30개 코인 고정 분모의 동일가중 평균이며, 초기에는 상장 코인이 적어 그만큼 희석됩니다. 2026년 구간(1~11월)은 검증 과정에서 반복적으로 들여다본 비교 구간이며 표본 밖 검증이 아닙니다. 지금까지 수백 개 설정을 시험했고 그중 양수만 골라낸 결과라는 다중검정 한계가 있습니다. 진입·청산 설정값과 원시 데이터는 공개하지 않습니다. 백테스트 연구이며 실주문 검증은 없고, 투자 권유가 아닙니다.",
    en: "The historical average was positive (+1.27% per month mean, +1.09% median), but realized-only maximum drawdown was -37.5%. The 2026 comparison window is low at +0.14%, and under doubled costs that window turns negative at -0.33%. Its monthly correlation with the market-panic dip family is high (0.64-0.71), so it is not an independent edge. It beats the random-entry baseline (self-computed -1.61%). No out-of-sample or live validation exists. Performance figures were reconciled trade-by-trade with an external recalculation (GPT code interpreter). The edge over the random-entry baseline (null) is self-computed and not yet externally verified. Figures and the chart below are simulated and realized-only (PnL booked at exit, open positions not marked to market); monthly returns are grouped by entry month while the chart and max drawdown book closed trades on the exit date. Equal-weight average over a fixed 30-coin denominator on an identical 83-month window (zero-signal months count as zero); early months are diluted since fewer coins were listed. The 2026 portion (January to November) is a comparison window inspected repeatedly during validation, not out-of-sample. Hundreds of configurations have been tested and only the positive ones are shown, a multiple-testing limitation. Entry/exit settings and raw data are not published. Backtest research only, no live execution; not investment advice."
  },
  performance: {
    headers: {
      ko: ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"],
      en: ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]
    }
  },
  configs: [{
    id: 1,
    label: { ko: "포트폴리오 단일 규칙 · 7,202건", en: "Single portfolio rule · 7,202 trades" },
    metrics: ["+1.27% / +1.09%", "54.5% / 1.18", "-37.5%", "하루 평균 2.85건 · 거래일 49% / 2.85 per day avg, 49% of days", "+0.14%/월 / +0.14% per month", "후보 · 실주문 미검증 / Candidate, no live validation"],
    rules: [
      ["신호 / Signal", "사흘 누적 큰 하락 / a large three-day cumulative drop"],
      ["청산 / Exit", "정해진 시간 상한 / a fixed time cap"],
      ["낙폭 / Drawdown", "실현 손익 기준 최대 낙폭 / Max drawdown on realized PnL"],
      ["독립성 / Independence", "패닉 딥 계열과 월간 상관 높음, 수익성 열위 / high monthly correlation with the panic-dip family, inferior profitability"],
      ["유니버스 / Universe", "여러 주요 코인, 동일 비중, 종목 선별 없음 / several major coins, equal weight, no per-coin selection"],
      ["비용 / Friction", "모델링한 비용 차감, 두 배 비용 스트레스 별도 확인 / modeled costs deducted, double-cost stress checked separately"],
      ["검증 / Verification", "성과 수치 외부 재계산 일치, null 수치는 자체 계산 / figures externally reconciled, null self-computed"],
      ["공개 범위 / Disclosure", "진입·청산 설정과 원시 데이터는 공개하지 않습니다. / Entry and exit settings and raw data are withheld."]
    ]
  }],
  charts: ['/assets/three-day-dip-long-15m-2026-12-11/pnl-realized.png'],
  captions: ["실현 손익만 반영한 일별 포트폴리오 NAV(왕복 0.2% 비용 차감 후, 시작=1.0). 최대 낙폭 -37.5%은 이 시리즈 기준. / Daily portfolio NAV, realized PnL only (net of 0.2% round-trip cost, start=1.0). Max drawdown -37.5% is measured on this series."],
  files: [
    ['전략 설명 (쉬운 말)', 'Plain-language explanation', '/assets/three-day-dip-long-15m-2026-12-11/SUMMARY.md']
  ]
},
  {"id": "downside-variance-concentration-long", "date": "2026-12-12", "customPerformance": true, "timeframe": "Intraday", "marketLabel": "Binance USD-M · 30-name fixed sleeve denominator · 2020-2026", "name": {"ko": "하락 변동성 집중 반등 롱", "en": "Downside Variance Concentration Reversal Long"}, "desc": {"ko": "가격이 하락할 때 전체 변동 중 하락 봉에 유난히 집중되는 경우를 골라 반등을 시험했습니다. 다음 봉 시가에 진입하고 정해진 시간이 지나면 청산하는 모형입니다.", "en": "The rule tests reversals after a price decline when unusually much of recent variance came from down candles. Entries are modeled at the next open with a fixed time exit."}, "status": {"ko": "월평균 +1.42%, 중앙값 +0.77%, 최악월 -11.82%. 종목·월·가격 게이트·완료 거래 수를 맞춘 무작위 진입 대조군 25회의 월평균 수익률 중앙값 +0.21%(범위 -0.19%~+0.47%). 기본 비용에서 PF 1.77, 실현 최대 낙폭 -13.62%. 두 배 비용에서는 전체 +1.18%/월, 2026년 비교 구간 +1.71%/월, PF 1.61, 실현 최대 낙폭 -14.97%. 2,968건으로 평균 1.175건/일이지만 진입일은 24.82%라 매일 거래하지 못했습니다. 기존 Top3를 넘지 못했습니다. 사후 선정, 2026년은 반복 사용한 비교 구간입니다. ChatGPT가 원장 산술 대조 중 대조군의 분석 창 끝에서 보유시간 0인 거래 4건을 찾았습니다. 이를 제외하는 조건으로 대조군을 다시 계산했으며, 표시 정밀도에서 결과는 같고 후보 원장은 변경되지 않았습니다. 실주문 검증 없음.", "en": "Mean +1.42% per month, median +0.77%, worst month -11.82%. The median of 25 matched control means was +0.21% (range -0.19% to +0.47%), matching asset, UTC month, price gate and completed trade count. Base cost PF 1.77, realized drawdown -13.62%. At doubled costs: +1.18% overall and +1.71% in the 2026 comparison window, PF 1.61, realized drawdown -14.97%. The 2,968 entries averaged 1.175 per calendar day but occurred on just 24.82% of days. This does not replace the existing Top 3. Selected retrospectively; 2026 was reused. ChatGPT arithmetic review found four zero-hold control trades at the sample boundary. We reran the controls locally excluding such entries; the displayed figures and candidate ledger are unchanged. No live validation."}, "performance": {"headers": {"ko": ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"], "en": ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]}}, "configs": [{"id": 1, "label": {"ko": "정해진 시간 청산", "en": "Fixed time exit"}, "metrics": ["+1.42% / +0.77%", "58.9% / 1.77", "-13.62%", "1.175건/일 · 진입일 24.82% / 1.175 per day · 24.82% entry days", "+2.06%/월", "후보 / Candidate"], "rules": [["신호 / Signal", "하락 봉에 집중된 변동성 / Variance concentrated in down candles"], ["비교 / Comparison", "과거 동일 표본, 실주문 없음 / Reused history, no live fills"]]}], "charts": ["/assets/downside-variance-concentration-long-15m-2026-12-12/pnl-realized.png"], "captions": ["청산일에 기록한 실현손익만 반영합니다. 평가손익과 펀딩은 포함하지 않습니다. / Books realized PnL on UTC exit dates. Excludes mark-to-market and funding."], "files": [["전략 설명", "Summary", "/assets/downside-variance-concentration-long-15m-2026-12-12/SUMMARY.md"]]},
  {"id": "funding-carry-overheat", "date": "2026-12-12", "customPerformance": true, "timeframe": "Hourly historical simulation", "marketLabel": "Binance spot and USD-M perpetuals · 8 assets", "name": {"ko": "F01 펀딩비 과열 캐리", "en": "F01 Elevated Funding Carry"}, "desc": {"ko": "확정 펀딩비율이 이례적으로 높은 양수일 때 현물을 매수하고 동일한 명목 금액의 무기한 선물 숏 포지션을 보유하는 캐리 규칙입니다. 펀딩이 더는 양수가 아니거나 보유 기간 상한에 도달하면 두 포지션을 청산합니다.", "en": "When confirmed funding is unusually positive, the model buys spot and shorts an equal notional of perpetual futures. Both legs close when funding is no longer positive or the holding cap is reached."}, "status": {"ko": "전체 고정자본 대비 누적 실현손익 +4.88%, 비용 두 배 +4.21%. 거래 59건 중 47건에서 순이익을 기록했습니다. 거래당 평균 +1.46%(비용 두 배 +1.26%), 평균 19일 보유. 8개 종목의 전체 거래 가능 일수 중 포지션을 보유한 비율은 13.5%였고, 비용 차감 전 손익의 96.1%가 펀딩에서 나왔습니다. 거래별 명목 수익률을 진입 연도별로 단순 합산한 결과는 2023년 +24.1%(22건), 2024년 +62.2%(33건), 2025년~2026년 4월 -0.3%(4건)였습니다. 이는 연간 자본 수익률이 아닙니다. 마지막 거래는 2025년 10월 11일입니다. 같은 고정자본으로 비교한 상시 캐리는 +24.25%로, F01의 +4.88%를 앞섰습니다. F01은 전략 승격을 보류합니다. F01의 시간봉 단위 평가손익을 반영한 시뮬레이션의 최대 낙폭은 -0.066%입니다. 이 값은 청산 시점의 실현 손익만 반영한 아래 그래프의 낙폭과 다릅니다. 8종목을 미리 고른 결과이며 시간봉 종가 체결을 가정했습니다. 호가창 기반 체결, 추가 슬리피지, 강제 청산, ADL은 모델에 포함하지 않았습니다.", "en": "Cumulative realized PnL was +4.88% of fixed capital, or +4.21% at double modeled cost. Of 59 trades, 47 were profitable; mean net trade return +1.46%, or +1.26% at double cost, with a mean hold of 19 days. Positions were open for 13.5% of available symbol-days. Funding accounted for 96.1% of gross PnL. Simple sums of trade returns by entry year, not annual capital returns: 2023 +24.1% (22 trades), 2024 +62.2% (33), and 2025 to April 2026 -0.3% (4). The final trade occurred on October 11, 2025. The always-on carry control returned +24.25% on the same fixed capital, versus +4.88% for F01. Promotion remains on hold. Modeled maximum drawdown on hourly marked equity was -0.066%; it is not the drawdown of the realized-only chart. Eight assets were preselected; fills were modeled at hourly closes. The model does not reflect order-book execution, incremental slippage, liquidation or ADL."}, "performance": {"headers": {"ko": ["고정자본 누적", "승률", "평균 순수익/거래", "평균 보유", "상태"], "en": ["Fixed-capital cumulative", "Win rate", "Mean net per trade", "Mean hold", "Status"]}}, "configs": [{"id": 1, "label": {"ko": "F01 · 59건", "en": "F01 · 59 trades"}, "metrics": ["+4.88%", "79.66%", "+1.46%", "18.95일 / days", "승격 보류 / On hold"], "rules": [["방식 / Setup", "현물 롱 및 같은 명목의 선물 숏 / Long spot and short perpetuals at equal notional"], ["평가 / Review", "과거 시뮬레이션, 전략 승격 보류 / Historical simulation, promotion on hold"]]}], "charts": ["/assets/funding-carry-overheat-2026-12-12/pnl-realized.png"], "captions": ["8종목, 2023년 7월~2026년 4월 UTC. 청산일마다 거래 비용을 차감한 손익을 기록해 고정자본 대비 누적한 값입니다. 미실현 손익·실시간 낙폭·상시 캐리 곡선은 포함하지 않습니다. / Eight assets, July 2023 to April 2026 UTC. Books net trade PnL on exit dates against fixed capital. Not marked equity, live drawdown or an always-on carry curve."], "files": [["전략 설명", "Summary", "/assets/funding-carry-overheat-2026-12-12/SUMMARY.md"]]},
  {"id": "btc-beta-hedged-residual-reversal", "date": "2026-12-12", "customPerformance": true, "timeframe": "15m matched historical simulation", "marketLabel": "Binance USD-M · 28 alts + BTC · 2020–2026 UTC", "name": {"ko": "BTC 베타 헤지 급락 반등", "en": "BTC Beta-Hedged Residual Reversal"}, "desc": {"ko": "알트코인이 BTC와의 과거 관계로 설명되는 수준보다 크게 하락한 뒤의 반등을 시험했습니다. 이 비교에서는 똑같은 알트 롱 거래를 두 계좌에서 돌리고, 한 계좌에만 BTC 순숏을 추가했습니다.", "en": "This study tests rebounds after altcoins fall more than their historical relationship with BTC would suggest. We replayed identical altcoin longs in two accounts and added a net BTC short to only one account."}, "status": {"ko": "같은 100,000 USDT로 시작해 알트 진입·청산 시각과 수량을 1,711건 모두 맞췄습니다. 차이는 베타 기준 BTC 순숏의 유무입니다. 기본 비용에서 무헤지 CAGR +10.44%, BTC 헤지 +7.38%였고, 15분 최대낙폭은 각각 -6.84%, -7.01%였습니다. 거래비용을 두 배로 하면 CAGR +8.34% 대 +3.17%, 최대낙폭 -6.83% 대 -9.51%였습니다. 이 표본에서는 BTC 헤지가 수익이나 최대낙폭을 개선하지 못했습니다. 2026년 1~11월은 재사용 비교구간이며, 미사용 표본이나 실제 주문 검증은 없습니다.", "en": "Both accounts started with 100,000 USDT and matched the timing and quantities of all 1,711 alt trades. The difference is the beta-sized net BTC short. At base costs, CAGR was +10.44% without and +7.38% with the hedge; 15-minute maximum drawdowns were -6.84% and -7.01%. At doubled costs, CAGR was +8.34% vs +3.17% and drawdown -6.83% vs -9.51%. The hedge did not improve return or maximum drawdown in this sample. January to November 2026 is a reused comparison window, not an untouched holdout. No live orders were tested."}, "performance": {"headers": {"ko": ["종료 NAV (USDT)", "CAGR", "15분 MDD", "최악월", "2026년 1~11월 누적"], "en": ["Final NAV (USDT)", "CAGR", "15m MDD", "Worst month", "Jan–Nov 2026 total"]}, "pairedOrder": true, "title": {"ko": "비용별 계좌 성과", "en": "Account results by cost"}}, "configs": [{"id": 1, "label": {"ko": "무헤지 · 기본 비용", "en": "No hedge · base costs"}, "metrics": ["198,707.58", "+10.44%", "-6.84%", "-1.88%", "+3.07%"], "rules": [["비교 / Comparison", "동일 알트 거래, BTC 노출만 변경 / Matched alt trades, BTC exposure toggled"], ["체결 / Fills", "실체결이 아닌 모형 / Modeled, not actual"]]}, {"id": 2, "label": {"ko": "BTC 헤지 · 기본 비용", "en": "BTC hedge · base costs"}, "metrics": ["163,663.10", "+7.38%", "-7.01%", "-3.59%", "+1.52%"], "rules": [["비교 / Comparison", "동일 알트 거래, BTC 노출만 변경 / Matched alt trades, BTC exposure toggled"], ["체결 / Fills", "실체결이 아닌 모형 / Modeled, not actual"]]}, {"id": 3, "label": {"ko": "무헤지 · 비용 2배", "en": "No hedge · double costs"}, "metrics": ["174,031.63", "+8.34%", "-6.83%", "-1.95%", "+1.75%"], "rules": [["비교 / Comparison", "동일 알트 거래, BTC 노출만 변경 / Matched alt trades, BTC exposure toggled"], ["체결 / Fills", "실체결이 아닌 모형 / Modeled, not actual"]]}, {"id": 4, "label": {"ko": "BTC 헤지 · 비용 2배", "en": "BTC hedge · double costs"}, "metrics": ["124,089.76", "+3.17%", "-9.51%", "-4.14%", "-1.57%"], "rules": [["비교 / Comparison", "동일 알트 거래, BTC 노출만 변경 / Matched alt trades, BTC exposure toggled"], ["체결 / Fills", "실체결이 아닌 모형 / Modeled, not actual"]]}], "charts": ["/assets/btc-beta-hedged-residual-reversal-2026-12-12/nav-hedge-comparison.png"], "captions": ["기본 비용: 같은 초기 자본에서 출발한 일별 평가 순자산. / Daily marked equity for both same-capital accounts at base costs."], "files": [["전략 설명", "Summary", "/assets/btc-beta-hedged-residual-reversal-2026-12-12/SUMMARY.md"]], "rulesTitle": {"ko": "비교 조건", "en": "Comparison setup"}, "chartsTitle": {"ko": "같은 초기 자본의 계좌 곡선", "en": "Equity curves with matched starting capital"}, "customRules": [{"label": {"ko": "비교: ", "en": "Comparison: "}, "value": {"ko": "알트 거래는 동일, BTC 헤지 유무만 변경", "en": "Matched alt trades, BTC hedge toggled"}}, {"label": {"ko": "체결: ", "en": "Fills: "}, "value": {"ko": "관측된 봉 가격으로 모의 체결, 실제 주문 없음", "en": "Modeled at observed bar prices, no live orders"}}], "referenceChart": {"path": "/assets/btc-beta-hedged-residual-reversal-2026-12-12/pnl-realized.png", "title": {"ko": "참고: 최초 실험의 거래별 실현손익", "en": "Reference: realized PnL in the original trade study"}, "caption": {"ko": "각 헤지 거래의 청산일 손익을 합산한 모형입니다. 축의 ‘equity’는 개별 거래 손익을 합산한 지수이며, 두 비교 계좌의 순자산이나 실제 계좌 NAV가 아닙니다.", "en": "This curve aggregates PnL on each individual hedge trade’s exit day. Its equity axis is a synthetic index, not a marked or live account NAV."}}},
  {"id": "downside-turnover-concentration-long", "date": "2026-12-12", "customPerformance": true, "timeframe": "Intraday", "marketLabel": "Binance USD-M · 30-name fixed sleeve denominator · 2020-2026", "name": {"ko": "하락 거래대금 집중 반등 롱", "en": "Downside Turnover Concentration Reversal Long"}, "desc": {"ko": "가격이 하락할 때 전체 거래대금 중 하락 봉의 비중이 높은 경우의 반등을 시험했습니다. 거래대금은 봉 종가와 거래량을 곱해 근사했습니다.", "en": "Tests rebounds when down candles account for unusually much turnover during a price decline. Turnover is proxied by candle close times volume."}, "status": {"ko": "월평균 +0.4087%, 중앙값 +0.4529%, 최악월 -5.6685%, 실현 손익 기준 최대 낙폭 -14.41%. 종목·진입월·가격 게이트·거래 수를 맞춘 무작위 대조 25개의 월평균 중앙값은 -0.0529%였습니다. 비용을 두 배로 적용하면 전체 +0.2286%/월, 2026년 1~11월 비교구간 +0.7384%/월입니다. 거래 2,242건, 하루 평균 0.888건, 진입일 671/2,526일(26.56%)로 매일 거래 조건을 충족하지 않았습니다. 동일한 과거 구간에서 사후 선정한 후보이며 실주문 검증은 없습니다.", "en": "Monthly mean +0.4087%, median +0.4529%, worst month -5.6685%, realized maximum drawdown -14.41%. Across 25 controls matched by asset, entry month, price gate and trade count, the median monthly mean was -0.0529%. At twice the costs, the full-period mean was +0.2286% monthly and the reused January to November 2026 comparison was +0.7384%. The 2,242 trades averaged 0.888 per calendar day and entries occurred on 671 of 2,526 days (26.56%). This is a retrospectively selected historical candidate, with no live validation."}, "performance": {"headers": {"ko": ["월평균 / 중앙값", "승률 / PF", "최대 낙폭(실현 기준)", "거래 빈도", "2026년 1~11월", "상태"], "en": ["Monthly mean / median", "Win rate / PF", "Max drawdown (realized)", "Trade frequency", "2026 Jan-Nov", "Status"]}}, "configs": [{"id": 1, "label": {"ko": "정해진 시간 청산", "en": "Fixed time exit"}, "metrics": ["+0.4087% / +0.4529%", "54.37% / 1.2510", "-14.41%", "0.888건/일 · 진입일 26.56% / 0.888 per day · 26.56% entry days", "+1.0645%/월", "후보 / Candidate"], "rules": [["신호 / Signal", "하락 봉에 집중된 거래대금 / Turnover concentrated in down candles"], ["평가 / Review", "과거 시뮬레이션, 실주문 검증 없음 / Historical simulation, no live validation"]]}], "charts": ["/assets/downside-turnover-concentration-long-15m-2026-12-12/pnl-realized.png"], "captions": ["UTC 청산일의 실현 손익만 반영합니다. 평가손익과 펀딩비는 포함하지 않습니다. / Books realized PnL on UTC exit dates. Excludes mark-to-market and funding."], "files": [["전략 설명", "Summary", "/assets/downside-turnover-concentration-long-15m-2026-12-12/SUMMARY.md"]]},
  {"id": "incumbent-breakout-lock-reentry", "date": "2026-12-12", "customPerformance": true, "timeframe": "1h historical replay", "marketLabel": "Binance spot · 11 assets · 2018–2026 UTC", "name": {"ko": "인컴버트 추세 돌파 · 익절로스·재진입", "en": "Incumbent Breakout with Profit Lock and Re-entry"}, "desc": {"ko": "12월 8일의 1시간봉 비교와 별도 2025년 1분봉 검증을 함께 담았습니다. 동시 보유 제한 없는 거래 손익과 3슬롯 평가 NAV는 구분했습니다.", "en": "Includes the December 8 hourly comparison and a separate 2025 one-minute replay. Uncapped per-trade PnL is reported separately from three-slot marked NAV."}, "status": {"ko": "승격하지 않았습니다. 거래 단위 PF는 선택구간 1.6083, 이전 비교구간 1.6063이었고, 선택구간은 1,888건·승률 53.92%·거래당 +1.4280%였습니다. 이는 계좌 수익률이 아닙니다. 보수적 3슬롯 비교에서 익절로스와 BTC 게이트 청산을 함께 적용한 Sharpe는 1.447로 기존 청산 1.527보다 낮았습니다. BTC 게이트 청산을 제외한 원본 선택구간 Sharpe는 1.143입니다. 이전 비교구간도 후보 평가에 사용했고 시간봉 NAV에 일부 공백이 있습니다. GPT는 산술만 대조했으며 실주문은 검증하지 않았습니다. 별도 2025년 1분봉 시험에서 최신 2배 익절로스는 월평균 -0.7459%, PF 0.1792, 1분 평가 MDD -24.23%였습니다. 비용·레버리지·분봉 순서 조합 10개 모두 월평균 손실이었고 실전 승격은 없었습니다. GPT는 10개 조건의 원장·NAV 산술만 검산했습니다.", "en": "Not promoted. Uncapped per-trade PF was 1.6083 in selection and 1.6063 in the earlier comparison; selection had 1,888 trades, a 53.92% win rate and +1.4280% per trade. These are not account returns. Under the conservative three-slot model, profit lock with gate exits had Sharpe 1.447 versus 1.527 for the incumbent exit in selection. The original selection run without BTC gate exits had Sharpe 1.143. The earlier comparison was seen during research and the hourly NAV has gaps. ChatGPT checked arithmetic only, not live execution. In a separate 2025 one-minute replay of the later rules, the 2x profit lock averaged -0.7459% monthly, with PF 0.1792 and marked drawdown -24.23%. All ten tested variants averaged losses. None was promoted. ChatGPT checked ledger and NAV arithmetic only across the ten cases."}, "performance": {"headers": {"ko": ["거래 수", "승률", "거래당 평균", "선택 구간 PF", "이전 구간 PF", "상태"], "en": ["Trades", "Win rate", "Mean net trade", "Selection PF", "Earlier PF", "Status"]}}, "configs": [{"id": 1, "label": {"ko": "12/8 거래 단위 재현", "en": "December 8 trade-level replay"}, "metrics": ["1,888 / 707", "53.92% / 54.03%", "+1.4280% / +1.4319%", "1.6083", "1.6063", "승격 안 함 / Not promoted"], "rules": [["진입 / Entry: ", "추세 돌파와 BTC 게이트 / Trend breakout and BTC gate"], ["청산 / Exit: ", "익절로스와 신호 유지 시 재진입 / Profit lock and re-entry while signal persists"]]}], "charts": ["/assets/incumbent-breakout-lock-reentry-2026-12-08/per-trade.png", "/assets/incumbent-breakout-lock-reentry-2026-12-08/three-slot.png", "/assets/incumbent-breakout-lock-reentry-2026-12-08/hand-1m-2025.png"], "captions": ["동일 거래 명목의 누적 순손익. 계좌 NAV가 아닙니다. / Additive net PnL per unit trade notional. This is not portfolio NAV.", "3슬롯 모형의 평가 NAV. 두 구간은 각각 1에서 시작합니다. / Marked NAV in the three-slot model; each window restarts at 1.", "별도 2025년 1분봉 시험의 일말 평가 NAV. 선물 펀딩비와 실체결은 미반영. / Separate 2025 one-minute replay, daily marked NAV. Excludes derivatives funding and actual execution."], "files": [["백테스트 요약", "Backtest summary", "/assets/incumbent-breakout-lock-reentry-2026-12-08/SUMMARY.md"]], "rulesTitle": {"ko": "12월 8일 비교 모형", "en": "December 8 comparison model"}},
  {"id": "directional-shared-capital-funding-stress", "date": "2026-12-12", "customPerformance": true, "timeframe": "15m marked simulation", "marketLabel": "Binance USD-M · 29 modeled assets · 2020–2026 UTC", "name": {"ko": "방향성 후보 · 공용 자본과 펀딩비 검증", "en": "Directional Candidates · Shared Capital and Funding Stress"}, "desc": {"ko": "기존 방향성 후보를 공용 자본의 보유 제약, 두 배 거래 비용, 과거 펀딩비와 15분 마크 가격을 반영해 다시 비교했습니다.", "en": "Compares four existing directional candidates with shared capital, capped concurrent holdings, doubled costs and funding modeled from archived rates and 15-minute marks."}, "status": {"ko": "실전 승격 없음. 하락 변동성 집중만 전체 +0.0534%/월, 2026년 비교구간 +0.1158%/월로 모두 양수였으나 수익 폭이 작습니다. 평균 이탈은 2026년 -0.2198%/월, 하락 거래대금 집중과 결합은 전체 평균 음수였습니다. 2026년은 미사용 표본이 아니고, 펀딩비 정산 가격은 근사입니다.", "en": "Not promoted. Downside variance alone remained positive in both the full sample (+0.0534% monthly) and the reused 2026 comparison (+0.1158%). Mean distance was negative in 2026 and downside turnover and the blend were negative across the full period. Funding settlement prices are approximated; no live execution evidence."}, "performance": {"headers": {"ko": ["월평균 전체 / 2026", "거래 수 · 주 평균", "15분 평가 MDD", "최종 평가 NAV", "직전 마크 사용 건", "상태"], "en": ["Monthly mean full / 2026", "Trades · weekly average", "15m marked MDD", "Final marked NAV", "Stale funding marks", "Status"]}}, "configs": [{"id": 1, "label": {"ko": "하락 변동성 집중", "en": "Downside variance"}, "metrics": ["+0.0534% / +0.1158%", "1,126 · 3.12/wk", "-10.50%", "1.0419x", "4", "승격 안 함 / Not promoted"], "rules": [["모형 / Model: ", "공용 자본, 펀딩비 정산 가격 근사 / Shared capital with approximated funding settlement prices"]]}, {"id": 2, "label": {"ko": "평균 이탈", "en": "Mean distance"}, "metrics": ["+0.6029% / -0.2198%", "2,259 · 6.26/wk", "-11.07%", "1.6217x", "8", "승격 안 함 / Not promoted"], "rules": [["모형 / Model: ", "공용 자본, 펀딩비 정산 가격 근사 / Shared capital with approximated funding settlement prices"]]}, {"id": 3, "label": {"ko": "하락 거래대금 집중", "en": "Downside turnover"}, "metrics": ["-0.0035% / +0.0116%", "1,161 · 3.22/wk", "-10.99%", "0.9934x", "6", "승격 안 함 / Not promoted"], "rules": [["모형 / Model: ", "공용 자본, 펀딩비 정산 가격 근사 / Shared capital with approximated funding settlement prices"]]}, {"id": 4, "label": {"ko": "급락 반등 결합", "en": "Dip blend"}, "metrics": ["-0.1114% / -0.9864%", "6,425 · 17.80/wk", "-28.16%", "0.8925x", "14", "승격 안 함 / Not promoted"], "rules": [["모형 / Model: ", "공용 자본, 펀딩비 정산 가격 근사 / Shared capital with approximated funding settlement prices"]]}], "charts": ["/assets/directional-shared-capital-funding-stress-2026-12-12/pnl-marked.png"], "captions": ["각 후보를 별도 계좌로 모형화한 일말 평가 NAV입니다. 네 후보를 한 계좌에 합친 결과가 아닙니다. / Separate simulated accounts, plotted at daily marked NAV; not a joint allocation."], "files": [["검증 요약", "Summary", "/assets/directional-shared-capital-funding-stress-2026-12-12/SUMMARY.md"]], "rulesTitle": {"ko": "비교 모형", "en": "Comparison model"}, "customRules": [{"label": {"ko": "모형: ", "en": "Model: "}, "value": {"ko": "공용 자본, 펀딩비 정산 가격 근사", "en": "Shared capital, with approximated funding settlement prices"}}]},
  {"id": "dip-accumulation-ladder-unified", "date": "2026-12-15", "customPerformance": true, "timeframe": "1m historical simulation", "marketLabel": "SOL·XRP·ETH·DOGE USDT perpetuals · Binance + BingX 1m", "name": {"ko": "눌림 적립 3단계 통합 · FAITHFUL-01 / B-tick / B-doge", "en": "Dip accumulation ladder, unified · FAITHFUL-01 / B-tick / B-doge"}, "desc": {"ko": "같은 원본 봇에서 나온 같은 구조 계열의 세 실행 전략을 나란히 비교합니다. 셋 모두 비용 2배 스트레스와 구간 이식을 통과했고, 차이는 진입 방식·종목 수·티켓 크기(수익-위험 선택)입니다.", "en": "Three executable strategies from the same original bot and the same structural family, compared side by side. All three passed doubled-cost stress and window porting; they differ in entry, symbol count and ticket size, which is a return-risk choice."}, "status": {"ko": "연속 복리(단일 계좌 10,000 USDT, 연 경계 리셋 없음, 2023~2025, 비용 2배) CAGR은 FAITHFUL-01 +15.77%, B-tick +32.61%, B-doge +57.17%입니다(연도별 고정계좌 기하평균 +15.39/+27.84/+45.56%, 기본 비용 +17.23/+28.36/+47.33%). 수익이 큰 쪽이 꼬리도 큽니다. B-doge 연속 복리의 시가평가 MDD는 -47.22%, 노출은 초기 계좌의 최대 4.9배(당시 평가액 기준 상한 240% 이내)까지 갔고, 무손절 구조라 연쇄 하락 시 강제청산이 가능합니다. 실현 지갑 낙폭 0%는 손실 미확정의 구조적 결과이지 안전 지표가 아닙니다. 진입 트리거·TP·간격은 원본 봇 체결 서명의 통계적 추출이며 원본 지표는 미식별입니다. 2026년 12월 세그먼트(13일, 11개월 데이터 공백 뒤 재개)는 연속 기준 FAITHFUL-01 +0.35%, B-tick -0.88%, B-doge -2.12%로 박리이며 CAGR에는 포함하지 않습니다. 문서의 한계 7개를 반드시 함께 읽어야 하며 과거 성과는 미래 수익을 보장하지 않습니다.", "en": "On a continuous compounding basis (single 10,000 USDT account, no year resets, 2023-2025, double cost), CAGR is FAITHFUL-01 +15.77%, B-tick +32.61%, B-doge +57.17% (yearly fixed-account geometric mean +15.39/+27.84/+45.56%; base cost +17.23/+28.36/+47.33%). Higher return comes with a fatter tail: B-doge continuous marked MDD reached -47.22% and exposure peaked at 4.9x the initial account (within the 240% cap measured on then-current equity); the no-stop structure allows liquidation in a cascade. The 0% realized wallet drawdown is structural, not a safety indicator. Entry triggers, TP and spacing are statistical extractions from the original bot's fill signature; its exact indicators are unidentified. The December 2026 segment (13 days, resumed after an 11-month data gap) is thin at +0.35% / -0.88% / -2.12% on the continuous basis and is excluded from CAGR. Read the document's seven limitations with these results; past performance does not guarantee future returns."}, "performance": {"pairedOrder": true, "headers": {"ko": ["순수익 (2배)", "시가 MDD (2배)", "라운드 (2배)"], "en": ["Net return (2x)", "Marked MDD (2x)", "Rounds (2x)"]}}, "configs": [{"id": 1, "label": {"ko": "FAITHFUL-01 · 2023", "en": "FAITHFUL-01 · 2023"}, "metrics": ["+13.46%", "-10.0%", "1,413"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "시간 그리드(SOL 15분, XRP 5분) + RSI ≤ 43 & 5분 음봉 / Time grid (SOL 15m, XRP 5m) + RSI ≤ 43 and a negative 5-minute bar"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 0.65% / 0.65% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.0%, XRP +0.5%"]]}, {"id": 2, "label": {"ko": "FAITHFUL-01 · 2024 (개발)", "en": "FAITHFUL-01 · 2024 (development)"}, "metrics": ["+17.77%", "-11.5%", "2,147"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "시간 그리드(SOL 15분, XRP 5분) + RSI ≤ 43 & 5분 음봉 / Time grid (SOL 15m, XRP 5m) + RSI ≤ 43 and a negative 5-minute bar"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 0.65% / 0.65% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.0%, XRP +0.5%"]]}, {"id": 3, "label": {"ko": "FAITHFUL-01 · 2025", "en": "FAITHFUL-01 · 2025"}, "metrics": ["+14.97%", "-11.6%", "1,807"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "시간 그리드(SOL 15분, XRP 5분) + RSI ≤ 43 & 5분 음봉 / Time grid (SOL 15m, XRP 5m) + RSI ≤ 43 and a negative 5-minute bar"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 0.65% / 0.65% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.0%, XRP +0.5%"]]}, {"id": 4, "label": {"ko": "FAITHFUL-01 · 2026-12-01~13", "en": "FAITHFUL-01 · 2026-12-01 to 13"}, "metrics": ["+0.35%", "-6.5%", "31"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "시간 그리드(SOL 15분, XRP 5분) + RSI ≤ 43 & 5분 음봉 / Time grid (SOL 15m, XRP 5m) + RSI ≤ 43 and a negative 5-minute bar"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 0.65% / 0.65% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.0%, XRP +0.5%"]]}, {"id": 5, "label": {"ko": "B-tick · 2023", "en": "B-tick · 2023"}, "metrics": ["+26.75%", "-14.3%", "904"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "15분 수익률 -0.4% 신선 하향 돌파 + RSI ≤ 43 / Fresh downward cross of -0.4% on the 15-minute return + RSI ≤ 43"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.5%, XRP +0.8%"]]}, {"id": 6, "label": {"ko": "B-tick · 2024 (개발)", "en": "B-tick · 2024 (development)"}, "metrics": ["+36.01%", "-16.1%", "1,277"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "15분 수익률 -0.4% 신선 하향 돌파 + RSI ≤ 43 / Fresh downward cross of -0.4% on the 15-minute return + RSI ≤ 43"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.5%, XRP +0.8%"]]}, {"id": 7, "label": {"ko": "B-tick · 2025", "en": "B-tick · 2025"}, "metrics": ["+21.18%", "-16.1%", "1,000"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "15분 수익률 -0.4% 신선 하향 돌파 + RSI ≤ 43 / Fresh downward cross of -0.4% on the 15-minute return + RSI ≤ 43"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.5%, XRP +0.8%"]]}, {"id": 8, "label": {"ko": "B-tick · 2026-12-01~13", "en": "B-tick · 2026-12-01 to 13"}, "metrics": ["-0.91%", "-10.3%", "12"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "15분 수익률 -0.4% 신선 하향 돌파 + RSI ≤ 43 / Fresh downward cross of -0.4% on the 15-minute return + RSI ≤ 43"], ["대상 / Universe", "SOL, XRP"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL +1.5%, XRP +0.8%"]]}, {"id": 9, "label": {"ko": "B-doge · 2023", "en": "B-doge · 2023"}, "metrics": ["+41.68%", "-18.2%", "1,288"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "B-tick과 동일(15분 -0.4% 신선 하향 돌파 + RSI ≤ 43) / Same as B-tick"], ["대상 / Universe", "SOL, XRP, ETH, DOGE"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL·ETH·DOGE -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL·ETH·DOGE +1.5%, XRP +0.8% (ETH·DOGE는 SOL 차용 / borrowed from SOL)"]]}, {"id": 10, "label": {"ko": "B-doge · 2024 (개발)", "en": "B-doge · 2024 (development)"}, "metrics": ["+59.66%", "-23.9%", "1,970"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "B-tick과 동일(15분 -0.4% 신선 하향 돌파 + RSI ≤ 43) / Same as B-tick"], ["대상 / Universe", "SOL, XRP, ETH, DOGE"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL·ETH·DOGE -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL·ETH·DOGE +1.5%, XRP +0.8% (ETH·DOGE는 SOL 차용 / borrowed from SOL)"]]}, {"id": 11, "label": {"ko": "B-doge · 2025", "en": "B-doge · 2025"}, "metrics": ["+36.34%", "-32.4%", "1,463"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "B-tick과 동일(15분 -0.4% 신선 하향 돌파 + RSI ≤ 43) / Same as B-tick"], ["대상 / Universe", "SOL, XRP, ETH, DOGE"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL·ETH·DOGE -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL·ETH·DOGE +1.5%, XRP +0.8% (ETH·DOGE는 SOL 차용 / borrowed from SOL)"]]}, {"id": 12, "label": {"ko": "B-doge · 2026-12-01~13", "en": "B-doge · 2026-12-01 to 13"}, "metrics": ["+0.27%", "-13.5%", "27"], "rules": [["공통 구조 / Shared structure", "크로스 마진 롱 전용, 시장가 진입, 고정 크기 티켓, 마지막 체결가 대비 정해진 간격 하락 시 같은 크기 추가(횟수 무제한), 계좌 노출 상한 240%, 평균단가 대비 고정 폭 전량 익절, 손절·시간청산 없음, 종목별 1라운드·종목 간 병렬 / Cross-margin long only, market entries, fixed tickets, unlimited equal adds at set spacing below the last fill, 240% account exposure cap, full fixed take-profit from average entry, no stop-loss or time exit, one round per symbol, parallel across symbols"], ["진입 / Entry", "B-tick과 동일(15분 -0.4% 신선 하향 돌파 + RSI ≤ 43) / Same as B-tick"], ["대상 / Universe", "SOL, XRP, ETH, DOGE"], ["티켓 / Ticket", "계좌 평가액의 1.0% / 1.0% of account equity"], ["추가 간격 / Add spacing", "SOL·ETH·DOGE -1.2%, XRP -0.7%"], ["TP (평균단가 대비) / TP vs avg entry", "SOL·ETH·DOGE +1.5%, XRP +0.8% (ETH·DOGE는 SOL 차용 / borrowed from SOL)"]]}], "chartsTitle": {"ko": "전략별 자산곡선 (연속 복리 · 비용 2배)", "en": "Equity curves by strategy (continuous compounding, 2x cost)"}, "charts": ["/assets/dip-accumulation-ladder-unified-2026-12-15/pnl-faithful-01.png", "/assets/dip-accumulation-ladder-unified-2026-12-15/pnl-btick.png", "/assets/dip-accumulation-ladder-unified-2026-12-15/pnl-bdoge.png"], "captions": ["FAITHFUL-01 연속 복리 단일 계좌의 일별 시가평가 누적 수익률(비용 2배). 연 경계 리셋이 없고 2026년 1~11월은 데이터 공백, 12월 세그먼트는 별도 구간입니다. / Continuous compounding single account at double cost; no year resets, Jan-Nov 2026 is a data gap and the December segment is separate.", "B-tick 연속 복리 단일 계좌의 일별 시가평가 누적 수익률(비용 2배). 연 경계 리셋이 없고 2026년 1~11월은 데이터 공백, 12월 세그먼트는 별도 구간입니다. / Continuous compounding single account at double cost; no year resets, Jan-Nov 2026 is a data gap and the December segment is separate.", "B-doge 연속 복리 단일 계좌의 일별 시가평가 누적 수익률(비용 2배). 연 경계 리셋이 없고 2026년 1~11월은 데이터 공백, 12월 세그먼트는 별도 구간입니다. / Continuous compounding single account at double cost; no year resets, Jan-Nov 2026 is a data gap and the December segment is separate."], "files": [["통합 리포트 문서", "Unified report document", "/assets/dip-accumulation-ladder-unified-2026-12-15/SUMMARY.md"], ["연속 자산곡선 데이터 (CSV)", "Continuous equity curve data (CSV)", "/assets/dip-accumulation-ladder-unified-2026-12-15/equity-curves-continuous.csv"], ["연도별 자산곡선 데이터 (CSV)", "Yearly equity curve data (CSV)", "/assets/dip-accumulation-ladder-unified-2026-12-15/equity-curves.csv"], ["CAGR 산출 근거 (연속)", "CAGR derivation (continuous)", "/assets/dip-accumulation-ladder-unified-2026-12-15/cagr-continuous.txt"], ["CAGR 산출 근거 (연도별)", "CAGR derivation (yearly)", "/assets/dip-accumulation-ladder-unified-2026-12-15/cagr-derivation.txt"]], "downloads": [["FAITHFUL-01 v1.1 봇 코드 (암호화 ZIP, 비밀번호 필요)", "FAITHFUL-01 v1.1 bot source (encrypted ZIP, password required)", "/assets/dip-accumulation-ladder-unified-2026-12-15/faithful01-bot.zip"]]}
];

const copy = {
  ko: { reports: '리포트 선택', rules: '선택한 조합 규칙', perf: '후보 조합 성과', files: '전략 파일', copied: '복사됨', loading: '파일을 불러오는 중…', failed: '복사하지 못했습니다', support: '지지선', touch: '터치 범위', body: '몸통 비율', close: '종가 위치', trend: '추세 필터', stop: '손절 버퍼', target: '익절 목표', none: '없음', result: '검증 결과', equity: '자산 곡선' },
  en: { reports: 'Select report', rules: 'Selected configuration rules', perf: 'Candidate performance', files: 'Strategy files', copied: 'Copied', loading: 'Loading file…', failed: 'Could not copy', support: 'Support age', touch: 'Touch band', body: 'Body ratio', close: 'Close location', trend: 'Trend filter', stop: 'Stop buffer', target: 'Profit target', none: 'None', result: 'Validation result', equity: 'Equity curves' },
};

let lang = 'ko';
let selectedReport = (typeof location !== 'undefined' && new URLSearchParams(location.search).get('report')) || 'cat3-tag-performance';
let selectedId = 1;

const GATE_HASH = '0f8eb4b72b6e0c9e88b388eb967b49e067ef1004bf07bffc22c3acb13b43580a';
const singleMode = typeof location !== 'undefined' && new URLSearchParams(location.search).get('src') === 'cc' && !!new URLSearchParams(location.search).get('report');
if (typeof document !== 'undefined') {
  if (singleMode) document.documentElement.classList.add('bt-single');
  const gateStyle = document.createElement('style');
  gateStyle.textContent = '.bt-single .report-control{display:none!important}.lock-card{max-width:420px;margin:12vh auto 0;padding:28px 24px;border:1px solid rgba(128,128,128,.4);border-radius:14px;display:grid;gap:14px}.lock-card h1{margin:0;font-size:22px}.lock-card p{margin:0;line-height:1.5}.lock-card small{opacity:.7}.lock-card input{font:inherit;padding:12px 14px;border-radius:10px;border:1px solid rgba(128,128,128,.5);background:transparent;color:inherit}.lock-card button{font:inherit;padding:12px 14px;border-radius:10px;border:0;cursor:pointer;font-weight:600}.lock-error{color:#e5484d;min-height:1.2em;font-size:14px}';
  document.head.appendChild(gateStyle);
}
function isUnlocked() {
  try { return singleMode || sessionStorage.getItem('btlab_ok') === GATE_HASH; } catch (e) { return singleMode; }
}
async function sha256Hex(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function openUnlock() {
  if (document.querySelector('#unlock-overlay')) return;
  const cs = getComputedStyle(document.body);
  let bg = cs.backgroundColor;
  if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = getComputedStyle(document.documentElement).backgroundColor;
  if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = '#fff';
  const overlay = document.createElement('div');
  overlay.id = 'unlock-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
  overlay.innerHTML = '<form class="lock-card" id="lock-form" autocomplete="off" style="margin:0;width:100%;background:' + bg + ';color:' + cs.color + '"><h1>🔒 구체적 수치 · Details</h1><p>힌트 · 나랑 가위바위보 이기면 알려줌<br><small>Hint · Beat me at rock-paper-scissors and I\u2019ll tell you</small></p><input id="lock-input" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="암호 / Password" aria-label="Password"><div class="lock-error" id="lock-error" role="alert"></div><button type="submit">열기 · Open</button><button type="button" id="lock-cancel" style="background:transparent;color:inherit;border:1px solid rgba(128,128,128,.5)">닫기 · Close</button></form>';
  document.body.appendChild(overlay);
  overlay.onclick = (event) => { if (event.target === overlay) overlay.remove(); };
  overlay.querySelector('#lock-cancel').onclick = () => overlay.remove();
  overlay.querySelector('#lock-form').onsubmit = async (event) => {
    event.preventDefault();
    const value = overlay.querySelector('#lock-input').value.trim().normalize('NFC');
    if ((await sha256Hex(value)) === GATE_HASH) {
      try { sessionStorage.setItem('btlab_ok', GATE_HASH); } catch (e) {}
      overlay.remove();
      render();
    } else {
      overlay.querySelector('#lock-error').textContent = '암호가 맞지 않아요 · Incorrect password';
    }
  };
  overlay.querySelector('#lock-input').focus();
}
function maskNumbers(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const text = node.nodeValue;
    if (!/\d/.test(text)) return;
    if (node.parentElement && node.parentElement.closest('.spoiler,.config-select,select,option,script,style')) return;
    const frag = document.createDocumentFragment();
    let last = 0;
    text.replace(/\d{4}-\d{2}-\d{2}|\d+(?:[.,]\d+)*/g, (match, index) => {
      if (match.includes('-')) return match;
      frag.append(text.slice(last, index));
      const spoiler = document.createElement('span');
      spoiler.className = 'spoiler';
      spoiler.textContent = match.replace(/\d/g, () => String(Math.floor(Math.random() * 10)));
      spoiler.setAttribute('role', 'button');
      spoiler.setAttribute('aria-label', 'Hidden number. Enter password to reveal.');
      spoiler.onclick = openUnlock;
      frag.append(spoiler);
      last = index + match.length;
      return match;
    });
    frag.append(text.slice(last));
    node.replaceWith(frag);
  });
}
function applyDetailLock() {
  document.querySelectorAll('.research-evidence,.file-layout').forEach((el) => {
    if (!el.isConnected) return;
    const box = document.createElement('div');
    box.className = 'locked-block';
    box.innerHTML = '<span>🔒 원본 파일은 암호 입력 후 볼 수 있어요 · Source files need a password</span><button type="button">암호 입력 · Unlock</button>';
    box.querySelector('button').onclick = openUnlock;
    el.replaceWith(box);
  });
  document.querySelectorAll('details[data-section="rules"],[data-section="process"],[data-section="objective"],[data-section="hypothesis"],.rules,.config-detail-row').forEach((el) => {
    if (el.isConnected) maskNumbers(el);
  });
  const anchor = document.querySelector('.research-header .sub, .sub');
  if (anchor && !document.querySelector('.mask-note')) {
    const note = document.createElement('p');
    note.className = 'mask-note';
    note.innerHTML = '<span>🔒 전략을 알 수 있는 수치는 가려져 있어요. 눌러서 암호를 입력하면 보여요 · Strategy numbers are hidden.</span> <button type="button">암호 입력 · Unlock</button>';
    note.querySelector('button').onclick = openUnlock;
    anchor.insertAdjacentElement('afterend', note);
  }
}
if (typeof document !== 'undefined') {
  const lockStyle = document.createElement('style');
  lockStyle.textContent = '.locked-block{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 16px;margin:12px 0;border:1px dashed rgba(128,128,128,.6);border-radius:12px;font-size:14px}.locked-block button,.mask-note button{font:inherit;padding:6px 10px;border-radius:8px;border:0;cursor:pointer;font-weight:600}.mask-note{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;opacity:.85;margin:10px 0}.spoiler{color:transparent!important;text-shadow:none;cursor:pointer;user-select:none;-webkit-user-select:none;border-radius:0;padding:0 1px;display:inline-block;line-height:1.1;background:repeating-conic-gradient(rgba(120,120,120,.75) 0 25%,rgba(120,120,120,.3) 0 50%) 0 0/6px 6px,repeating-conic-gradient(rgba(190,190,190,0) 0 25%,rgba(190,190,190,.35) 0 50%) 3px 3px/6px 6px;image-rendering:pixelated}';
  document.head.appendChild(lockStyle);
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function ruleCards(ruleSet, t) {
  if (Array.isArray(ruleSet?.[0])) {
    return ruleSet.map(([label, value]) => '<div><span>' + label + '</span><b>' + value + '</b></div>').join('');
  }
  return [[t.support, `${ruleSet[0]} bars (3-left / 3-right swing low)`], [t.touch, `±${ruleSet[1].toFixed(2)}%`], [t.body, `≥ ${ruleSet[2]}% of range`], [t.close, `Top ${ruleSet[3]}%`], [t.trend, ruleSet[4] ? `Close > SMA ${ruleSet[4]}` : t.none], [t.stop, `${ruleSet[5].toFixed(2)}% below signal low`], [t.target, `${ruleSet[6].toFixed(1)}R`]]
    .map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join('');
}

export function reportRuleCards(report, activeConfig, lang, t) {
  if (!report.customRules) return ruleCards(activeConfig.rules, t);
  return report.customRules
    .map((rule) => `<div><span>${escapeHtml(rule.label[lang])}</span><b>${escapeHtml(rule.value[lang])}</b></div>`)
    .join('');
}

export function resolveMarketLabel(report, isMultiAsset) {
  return report.marketLabel || (isMultiAsset
    ? 'PEPEUSDT / SOLUSDT / XRPUSDT / LINKUSDT / ADAUSDT / AVAXUSDT'
    : report.symbol || 'BTCUSDT / ETHUSDT');
}

function copyText(value) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(value);
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error('Copy unavailable'));
}

const cagrReports = {"dip-accumulation-ladder-unified":{"note": {"ko": "연속 복리: 단일 계좌 10,000 USDT, 티켓은 당시 평가액 비율, 연 경계 리셋 없음, 2023-01-01~2025-12-31(3.0년). 연도별 고정계좌 기하평균은 검증 근거로 함께 표시합니다. 2026년 12월 세그먼트(13일)는 CAGR에 포함하지 않습니다. 연속 복리가 더 높게 나오는 이유는 성장한 평가액에 티켓이 비례해 커지는 복리 효과이며, 같은 이유로 꼬리도 커집니다(B-doge 연속 MDD -47.22%).", "en": "Continuous compounding: single 10,000 USDT account, tickets sized off then-current equity, no year resets, 2023-01-01 to 2025-12-31 (3.0 years). The yearly fixed-account geometric mean is shown alongside as the validation basis. The 13-day December 2026 segment is excluded from CAGR. Continuous compounding reads higher because tickets grow with equity; the same effect fattens the tail (B-doge continuous MDD -47.22%)."}, "rows": [{"label": {"ko": "FAITHFUL-01 · 연속 복리 · 비용 2배", "en": "FAITHFUL-01 · continuous · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+15.77%"}, {"label": {"ko": "B-tick · 연속 복리 · 비용 2배", "en": "B-tick · continuous · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+32.61%"}, {"label": {"ko": "B-doge · 연속 복리 · 비용 2배", "en": "B-doge · continuous · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+57.17%"}, {"label": {"ko": "FAITHFUL-01 · 연도별 고정계좌 · 비용 2배", "en": "FAITHFUL-01 · yearly fixed · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+15.39%"}, {"label": {"ko": "B-tick · 연도별 고정계좌 · 비용 2배", "en": "B-tick · yearly fixed · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+27.84%"}, {"label": {"ko": "B-doge · 연도별 고정계좌 · 비용 2배", "en": "B-doge · yearly fixed · double costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+45.56%"}, {"label": {"ko": "FAITHFUL-01 · 연도별 고정계좌 · 기본 비용", "en": "FAITHFUL-01 · yearly fixed · base costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+17.23%"}, {"label": {"ko": "B-tick · 연도별 고정계좌 · 기본 비용", "en": "B-tick · yearly fixed · base costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+28.36%"}, {"label": {"ko": "B-doge · 연도별 고정계좌 · 기본 비용", "en": "B-doge · yearly fixed · base costs"}, "period": "2023-01-01 → 2026-01-01 UTC", "value": "+47.33%"}]},"alt-btc-spread-reversal-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"amihud-illiquidity-reversal-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"blended-dip-reversal":{"note":{"ko":"아래는 공용 자본 평가 모형입니다. 기존 청산일 합산 곡선의 계좌 CAGR은 N/A입니다.","en":"Values use the separate marked shared-capital model. Account CAGR is N/A for the original exit-day aggregate."},"rows":[{"label":{"ko":"30슬롯, 소액 분산 · 기본 비용","en":"30 slots, small allocations · base costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+32.77%"},{"label":{"ko":"30슬롯, 소액 분산 · 비용 2배","en":"30 slots, small allocations · double costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+12.87%"},{"label":{"ko":"3슬롯, 소액 분산 · 기본 비용","en":"3 slots, small allocations · base costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+3.92%"},{"label":{"ko":"3슬롯, 소액 분산 · 비용 2배","en":"3 slots, small allocations · double costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"-2.42%"},{"label":{"ko":"3슬롯, 집중 배분 · 기본 비용","en":"3 slots, concentrated allocations · base costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+5.49%"},{"label":{"ko":"3슬롯, 집중 배분 · 비용 2배","en":"3 slots, concentrated allocations · double costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"-43.62%"}]},"btc-beta-hedged-residual-reversal":{"note":{"ko":"같은 알트 거래를 재현한 두 평가 계좌입니다. 최초 개별 거래 합산 곡선의 계좌 CAGR은 N/A입니다.","en":"Each pair uses matched alt trades and marked equity. Account CAGR remains N/A for the original trade aggregate."},"rows":[{"label":{"ko":"무헤지 · 기본 비용","en":"No hedge · base costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+10.44%"},{"label":{"ko":"BTC 헤지 · 기본 비용","en":"BTC hedge · base costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+7.38%"},{"label":{"ko":"무헤지 · 비용 2배","en":"No hedge · double costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+8.34%"},{"label":{"ko":"BTC 헤지 · 비용 2배","en":"BTC hedge · double costs"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+3.17%"}]},"btc-panic-dip-accel-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"btc-panic-dip-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"cross-sectional-reversal-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"directional-shared-capital-funding-stress":{"note":{"ko":"3슬롯·비용 두 배·근사 펀딩을 적용한 별도 평가 계좌입니다. 네 후보를 한 계좌에 합친 것이 아닙니다.","en":"Separate marked simulations with three slots, doubled costs and modeled funding, not a joint portfolio."},"rows":[{"label":{"ko":"하락 변동성 집중","en":"Downside variance"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+0.60%"},{"label":{"ko":"평균 이탈","en":"Mean distance"},"period":"2020-01-01 → 2026-12-01 UTC","value":"+7.24%"},{"label":{"ko":"하락 거래대금 집중","en":"Downside turnover"},"period":"2020-01-01 → 2026-12-01 UTC","value":"-0.10%"},{"label":{"ko":"급락 반등 결합","en":"Dip blend"},"period":"2020-01-01 → 2026-12-01 UTC","value":"-1.63%"}]},"downside-turnover-concentration-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[],"companion":"directional-shared-capital-funding-stress"},"downside-variance-concentration-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[],"companion":"directional-shared-capital-funding-stress"},"funding-carry-overheat":{"note":{"ko":"F01 고정 자본 시간봉 평가 모형의 시작·종료 잔액을 사용했습니다. 종료 시 열린 포지션은 없었습니다. 실계좌 수익률은 아닙니다.","en":"Uses starting and terminal capital in the hourly marked fixed-capital simulation. No terminal open positions. Not a live-account return."},"rows":[{"label":{"ko":"F01 · 기본 비용","en":"F01 · base costs"},"period":"2023-07-01T00:00:00 → 2026-05-01T00:00:00 UTC","value":"+1.70%"}]},"funding-extreme-reversal":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"incumbent-breakout-lock-reentry":{"note":{"ko":"각 3슬롯 평가 계좌를 시작값 1에서 따로 계산했습니다. 앞부분의 동시 보유 제한 없는 거래 합산 손익은 CAGR N/A입니다.","en":"Each three-slot marked simulation starts at NAV 1. CAGR is N/A for the uncapped additive trade PnL."},"rows":[{"label":{"ko":"기존 청산 · 원본 / 선택","en":"Incumbent exit · replay / selection"},"period":"2021-02-06 00:00:00 → 2026-12-07T00:00:00 UTC","value":"+37.40%"},{"label":{"ko":"기존 청산 · 원본 / 이전 비교","en":"Incumbent exit · replay / earlier comparison"},"period":"2018-02-01 00:00:00 → 2020-12-01T00:00:00 UTC","value":"+48.04%"},{"label":{"ko":"익절로스·재진입 · 원본 / 선택","en":"Profit lock and re-entry · replay / selection"},"period":"2021-02-06 00:00:00 → 2026-12-07T00:00:00 UTC","value":"+21.92%"},{"label":{"ko":"익절로스·재진입 · 원본 / 이전 비교","en":"Profit lock and re-entry · replay / earlier comparison"},"period":"2018-02-01 00:00:00 → 2020-12-01T00:00:00 UTC","value":"+43.05%"},{"label":{"ko":"익절로스·BTC 게이트 청산 · 원본 / 선택","en":"Profit lock and BTC gate exit · replay / selection"},"period":"2021-02-06 00:00:00 → 2026-12-07T00:00:00 UTC","value":"+30.33%"},{"label":{"ko":"익절로스·BTC 게이트 청산 · 원본 / 이전 비교","en":"Profit lock and BTC gate exit · replay / earlier comparison"},"period":"2018-02-01 00:00:00 → 2020-12-01T00:00:00 UTC","value":"+48.08%"},{"label":{"ko":"기존 청산 · 보수적 / 선택","en":"Incumbent exit · conservative / selection"},"period":"2021-02-06 00:00:00 → 2026-12-07T00:00:00 UTC","value":"+37.28%"},{"label":{"ko":"기존 청산 · 보수적 / 이전 비교","en":"Incumbent exit · conservative / earlier comparison"},"period":"2018-02-01 00:00:00 → 2020-12-01T00:00:00 UTC","value":"+48.04%"},{"label":{"ko":"익절로스·BTC 게이트 청산 · 보수적 / 선택","en":"Profit lock and BTC gate exit · conservative / selection"},"period":"2021-02-06 00:00:00 → 2026-12-07T00:00:00 UTC","value":"+29.58%"},{"label":{"ko":"익절로스·BTC 게이트 청산 · 보수적 / 이전 비교","en":"Profit lock and BTC gate exit · conservative / earlier comparison"},"period":"2018-02-01 00:00:00 → 2020-12-01T00:00:00 UTC","value":"+42.40%"},{"label":{"ko":"2025년 1분봉 / 2배 익절로스 · 기본 비용","en":"2025 one-minute / 2x profit lock · base costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-9.90%"},{"label":{"ko":"2025년 1분봉 / 2배 익절로스 · 비용 2배","en":"2025 one-minute / 2x profit lock · double costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-11.72%"},{"label":{"ko":"2025년 1분봉 / 2배 부분익절 · 기본 비용","en":"2025 one-minute / 2x partial exits · base costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-4.07%"},{"label":{"ko":"2025년 1분봉 / 2배 부분익절 · 비용 2배","en":"2025 one-minute / 2x partial exits · double costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-5.30%"},{"label":{"ko":"2025년 1분봉 / 3배 익절로스 · 기본 비용","en":"2025 one-minute / 3x profit lock · base costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-14.75%"},{"label":{"ko":"2025년 1분봉 / 3배 익절로스 · 비용 2배","en":"2025 one-minute / 3x profit lock · double costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-17.36%"},{"label":{"ko":"2025년 1분봉 / 3배 부분익절 · 기본 비용","en":"2025 one-minute / 3x partial exits · base costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-6.64%"},{"label":{"ko":"2025년 1분봉 / 3배 부분익절 · 비용 2배","en":"2025 one-minute / 3x partial exits · double costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-8.44%"},{"label":{"ko":"2025년 1분봉 / 2배 익절로스 · 분봉 순서 민감도 · 기본 비용","en":"2025 one-minute / 2x profit lock · alternate minute order · base costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-15.19%"},{"label":{"ko":"2025년 1분봉 / 2배 익절로스 · 분봉 순서 민감도 · 비용 2배","en":"2025 one-minute / 2x profit lock · alternate minute order · double costs"},"period":"2025-01-01 → 2026-01-01 UTC","value":"-17.45%"}]},"market-dip-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"mean-distance-dip-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[],"companion":"directional-shared-capital-funding-stress"},"three-day-dip-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"trade-count-surge-long":{"note":{"ko":"이 보고서의 곡선은 거래별 손익을 집계한 실현 손익 모형입니다. 공용 자본을 시간별로 평가한 계좌 NAV가 없어 계좌 CAGR은 산출하지 않았습니다.","en":"The curve aggregates realized trade PnL. Account CAGR is not available without a shared-capital marked account NAV."},"rows":[]},"cat3-walk-forward-quality":{"note":{"ko":"실행 원장의 시작 자본과 종료 잔액 기준입니다. 각 정책은 별도 계좌이며 합산하지 않습니다.","en":"Based on each executed ledger’s initial capital and terminal equity. Policies are separate; no combined CAGR."},"rows":[{"label":{"ko":"워크포워드","en":"Walk-forward"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+6.18%"}]},"cat3-qualified-fixed-policies":{"note":{"ko":"실행 원장의 시작 자본과 종료 잔액 기준입니다. 각 정책은 별도 계좌이며 합산하지 않습니다.","en":"Based on each executed ledger’s initial capital and terminal equity. Policies are separate; no combined CAGR."},"rows":[{"label":{"ko":"B-atr2-filterfirst","en":"B-atr2-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+5.19%"},{"label":{"ko":"B-atr2-shortlist","en":"B-atr2-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+3.00%"},{"label":{"ko":"B-atr3-filterfirst","en":"B-atr3-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+9.59%"},{"label":{"ko":"B-atr3-shortlist","en":"B-atr3-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+8.25%"},{"label":{"ko":"B-fixed5-filterfirst","en":"B-fixed5-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+11.41%"},{"label":{"ko":"B-fixed5-shortlist","en":"B-fixed5-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+8.91%"},{"label":{"ko":"B-hold48-filterfirst","en":"B-hold48-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+16.95%"},{"label":{"ko":"B-hold48-shortlist","en":"B-hold48-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+14.31%"},{"label":{"ko":"B-stalled-filterfirst","en":"B-stalled-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+5.70%"},{"label":{"ko":"B-stalled-shortlist","en":"B-stalled-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+3.08%"},{"label":{"ko":"B-structure-filterfirst","en":"B-structure-filterfirst"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+13.31%"},{"label":{"ko":"B-structure-shortlist","en":"B-structure-shortlist"},"period":"2023-07-01 → 2026-10-13 UTC","value":"+8.66%"}]}};

function renderCagr(report, lang) {
  const data = cagrReports[report.id];
  if (!data) return '';
  const ko = lang === 'ko';
  const table = data.rows.length ? `<div class="table-wrap"><table><thead><tr><th>${ko ? '모형' : 'Model'}</th><th>${ko ? '기간(UTC)' : 'Window (UTC)'}</th><th>CAGR</th></tr></thead><tbody>${data.rows.map(row => `<tr><td>${escapeHtml(row.label[lang])}</td><td>${escapeHtml(row.period.replaceAll('T00:00:00','').replaceAll(' 00:00:00','').replace(/ UTC$/, ''))}</td><td>${escapeHtml(row.value)}</td></tr>`).join('')}</tbody></table></div><p class="sub">${ko ? '종료·시작 잔액의 비율을 실제 경과일로 연환산했습니다. 1년은 365.2425일 기준입니다.' : 'Modeled endpoint growth annualized over actual elapsed days using 365.2425 days per year.'}</p>` : `<p><b>${ko ? '계좌 CAGR: 산출 불가 (N/A)' : 'Account CAGR: N/A'}</b></p>`;
  const companion = data.companion ? `<p><a href="?report=${escapeHtml(data.companion)}">${ko ? '별도 공용 자본·펀딩비 비교의 CAGR' : 'CAGR in the separate shared-capital and funding comparison'}</a></p>` : '';
  return `<section id="report-cagr"><h2>${ko ? '연복리 수익률 (CAGR)' : 'Compound annual growth rate (CAGR)'}</h2><p>${escapeHtml(data.note[lang])}</p>${table}${companion}</section>`;
}

const removedReportIds = new Set(["volume-spike-fade", "trend-dip-pullback", "taker-imbalance-reversal-long", "faithful-01-time-grid-accumulation", "cb-hybrid-dip-trigger-accumulation", "b-doge-dip-trigger-4symbol"]);

const sortedReports = [...reports, ...researchReports].sort((a, b) => b.date.localeCompare(a.date));

function reportOptions() {
  return sortedReports.map((item) => `<option value="${item.id}" ${item.id === selectedReport ? 'selected' : ''}>${escapeHtml((item.name || item.title)[lang])} · ${item.date}</option>`).join('');
}

function selectReport(id, focus = true) {
  if (singleMode && id !== selectedReport) return;
  selectedReport = id;
  const legacy = reports.find((item) => item.id === id);
  if (legacy) selectedId = legacy.configs[0].id;
  render();
  if (focus) {
    const heading = document.querySelector('#report-title, h1');
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function bindResearchFileViewer() {
  const buttons = document.querySelectorAll('.file-select');
  const load = async (button) => {
    document.querySelector('#file-name').textContent = button.textContent;
    const output = document.querySelector('#file-content');
    output.textContent = copy[lang].loading;
    try { const response = await fetch(`/assets/catching-cat-research/${button.dataset.evidencePath}`); output.textContent = response.ok ? await response.text() : 'Could not load file.'; }
    catch { output.textContent = 'Could not load file.'; }
  };
  buttons.forEach((button) => { button.onclick = () => load(button); });
  document.querySelector('#copy-file').onclick = async () => { const status = document.querySelector('#copy-status'); try { await copyText(document.querySelector('#file-content').textContent); status.textContent = copy[lang].copied; } catch { status.textContent = copy[lang].failed; } };
  if (buttons[0]) load(buttons[0]);
}

function renderResearchPage(report) {
  const t = copy[lang];
  document.querySelector('#app').innerHTML = `<div class="wrap"><nav><span class="brand"><img src="/assets/brand/bt-logo.png" alt="BT Lab logo"><span class="brand-copy">BT LAB<small>BACKTEST RESEARCH</small></span></span><div class="nav-controls"><label class="report-control">${t.reports}<select id="report">${reportOptions()}</select></label><div id="language-toggle" role="group" aria-label="Language"><button type="button" data-lang="ko" class="${lang === 'ko' ? 'active' : ''}" aria-pressed="${lang === 'ko'}">KR</button><button type="button" data-lang="en" class="${lang === 'en' ? 'active' : ''}" aria-pressed="${lang === 'en'}">EN</button></div></div></nav>${renderResearchReport(report, { lang, lineage: researchLineage, reports: researchReports })}</div>`;
  document.querySelector('#report').onchange = (event) => selectReport(event.target.value);
  document.querySelectorAll('[data-lang]').forEach((button) => { button.onclick = () => { lang = button.dataset.lang; render(); }; });
  document.querySelectorAll('[data-report-id]:not([disabled])').forEach((button) => { button.onclick = () => selectReport(button.dataset.reportId); });
  bindResearchFileViewer();
}

function render() {
  renderBase();
  if (typeof document !== 'undefined' && !isUnlocked()) applyDetailLock();
}

function renderBase() {
  if (removedReportIds.has(selectedReport)) {
    document.title = '삭제된 리포트 | BT Lab';
    document.querySelector('#app').innerHTML = `<div class="wrap"><section><h1>삭제된 리포트</h1><p>이 리포트는 BT Lab에서 삭제되었습니다.</p><p lang="en">This report was removed from BT Lab.</p><p><a href="/btlab/">BT Lab 리포트 목록 / Report list</a></p></section></div>`;
    return;
  }
  const t = copy[lang];
  const researchReport = researchReports.find((item) => item.id === selectedReport);
  if (researchReport) { renderResearchPage(researchReport); return; }
  const report = reports.find((item) => item.id === selectedReport) ?? reports.find((item) => item.id === 'cat3-tag-performance') ?? reports[0];
  if (!report.configs.some((item) => item.id === selectedId)) selectedId = report.configs[0].id;
  const activeConfig = report.configs.find((item) => item.id === selectedId);
  const isSingleAsset = Boolean(report.symbol);
  const isMultiAsset = Boolean(report.multiAsset);
  const isCustom = Boolean(report.customPerformance);
  const customRows = isCustom ? [...report.configs].sort((a, b) => (report.performance.pairedOrder ? a.id - b.id : parseFloat(b.metrics[1]) - parseFloat(a.metrics[1]))).map((config) => {
    const cells = config.metrics.map((value) => '<td>' + value + '</td>').join('');
    const detail = selectedId === config.id ? '<tr class="config-detail-row"><td colspan="' + (config.metrics.length + 1) + '"><div class="config-grid">' + reportRuleCards(report, config, lang, t) + '</div></td></tr>' : '';
    const label = config.label?.[lang] || 'Walk-forward';
    return '<tr class="' + (selectedId === config.id ? 'selected' : '') + '"><td><button class="config-select" data-id="' + config.id + '">' + escapeHtml(label) + '</button></td>' + cells + '</tr>' + detail;
  }).join('') : '';
  const rows = isCustom ? customRows : report.configs.map((config) => {
    if (isMultiAsset) {
      const assetRows = Object.entries(config.assets).map(([symbol, values]) => `<tr class="${selectedId === config.id ? 'selected' : ''}"><td><button class="config-select" data-id="${config.id}">#${config.id}</button></td><td>${symbol}</td><td>${values[0]}</td><td>${values[1].toFixed(1)}%</td><td>${values[2] >= 0 ? '+' : ''}${values[2].toFixed(2)}R</td><td>${values[3].toFixed(2)}</td></tr>`).join('');
      const detail = selectedId === config.id ? `<tr class="config-detail-row"><td colspan="6"><div class="config-grid">${reportRuleCards(report, config, lang, t)}</div></td></tr>` : '';
      return assetRows + detail;
    }
    const cells = isSingleAsset
      ? `<td>${config.pepe[0]}</td><td>${config.pepe[1].toFixed(1)}%</td><td>${config.pepe[2] >= 0 ? '+' : ''}${config.pepe[2].toFixed(2)}R</td><td>${config.pepe[3].toFixed(2)}</td>`
      : `<td>${config.btc[0]} / ${config.eth[0]}</td><td>${config.btc[1]}% / ${config.eth[1]}%</td><td>+${config.btc[2].toFixed(2)}R / +${config.eth[2].toFixed(2)}R</td><td>${config.btc[3].toFixed(2)} / ${config.eth[3].toFixed(2)}</td>`;
    return `<tr class="${selectedId === config.id ? 'selected' : ''}"><td><button class="config-select" data-id="${config.id}">#${config.id}</button></td>${cells}</tr>${selectedId === config.id ? `<tr class="config-detail-row"><td colspan="5"><div class="config-grid">${reportRuleCards(report, config, lang, t)}</div></td></tr>` : ''}`;
  }).join('');

  const marketLabel = resolveMarketLabel(report, isMultiAsset);
  const tableLabels = isCustom ? '<th>Strategy</th>' + (report.performance.headers[lang] || report.performance.headers).map((header) => '<th>' + header + '</th>').join('') : isMultiAsset ? '<th>Config</th><th>Asset</th><th>Trades</th><th>Win rate</th><th>Expectancy R</th><th>PF</th>' : isSingleAsset ? '<th>Config</th><th>Trades</th><th>Win rate</th><th>Expectancy R</th><th>PF</th>' : '<th>Config</th><th>Trades<br>BTC / ETH</th><th>Win rate<br>BTC / ETH</th><th>Expectancy R<br>BTC / ETH</th><th>PF<br>BTC / ETH</th>';
  const policyPnlFigure = report.policyPnl ? `<section id="policy-pnl"><h2>${lang === 'ko' ? '정책별 누적 실현손익' : 'Cumulative realized PnL by policy'}</h2><label class="report-control">${lang === 'ko' ? '정책 선택' : 'Choose policy'} <select id="policy-pnl-config">${report.configs.map((config) => `<option value="${config.id}"${config.id === selectedId ? ' selected' : ''}>${escapeHtml(config.label[lang])}</option>`).join('')}</select></label><p><strong>${report.policyPnlTotals[selectedId - 1]} USDT</strong> ${lang === 'ko' ? '· 2026-10-12 UTC 기준' : '· as of 12 Oct 2026 UTC'}</p><div class="charts"><figure><img src="${report.policyPnl[selectedId - 1]}" alt="${escapeHtml(activeConfig.label[lang])}, ${lang === 'ko' ? '누적 실현손익 곡선' : 'cumulative realized PnL'}"/><figcaption>${lang === 'ko' ? '선택한 정책의 실행 원장만 UTC 청산일 기준으로 집계했습니다. 차트는 전 정책에 같은 축을 사용합니다. 정책들은 신호가 겹치므로 합산할 수 없습니다. 과거 전체 기간을 본 뒤 추린 진단이며, 미실현 손익은 제외했습니다. 표의 시간별 평가손익 기준 최대 낙폭과는 다른 시리즈입니다.' : 'Only the selected policy ledger is grouped by UTC exit date. All charts share the same axes. Policies share signals and must not be added together. These are hindsight diagnostics; unrealized PnL is excluded. This is not the hourly marked equity series used for max drawdown.'}</figcaption></figure></div></section>` : '';
  document.querySelector('#app').innerHTML = `<div class="wrap"><nav><span class="brand">BT LAB<span>BACKTEST RESEARCH</span></span><div class="nav-controls"><label class="report-control">${t.reports}<select id="report">${reportOptions()}</select></label><div id="language-toggle" role="group" aria-label="Language"><button type="button" data-lang="ko" class="${lang === 'ko' ? 'active' : ''}" aria-pressed="${lang === 'ko'}">KR</button><button type="button" data-lang="en" class="${lang === 'en' ? 'active' : ''}" aria-pressed="${lang === 'en'}">EN</button></div></div></nav><p class="eyebrow">${marketLabel} · ${report.timeframe || 'Daily'} <span class="date-chip">${report.date}</span></p><h1>${report.name[lang]}</h1><p class="sub">${report.desc[lang]}</p><div class="banner"><b>${t.result}</b> ${report.status[lang]}</div><section><h2>${report.rulesTitle?.[lang] ? escapeHtml(report.rulesTitle[lang]) : `${t.rules}: #${selectedId}`}</h2><div class="rules">${reportRuleCards(report, activeConfig, lang, t)}</div></section>${policyPnlFigure}${report.charts.length ? `<section><h2>${report.chartsTitle?.[lang] || t.equity}</h2><div class="charts">${report.charts.map((path, index) => `<figure><img src="${path}" alt="${report.chartsTitle?.[lang] || t.equity}"/><figcaption>${report.captions[index]}</figcaption></figure>`).join('')}</div></section>` : ''}<section><h2>${report.performance?.title?.[lang] || t.perf}</h2><div class="table-wrap"><table><thead><tr>${tableLabels}</tr></thead><tbody>${rows}</tbody></table></div></section>${renderCagr(report, lang)}${report.referenceChart ? `<section id="reference-trade-chart"><h2>${escapeHtml(report.referenceChart.title[lang])}</h2><div class="charts"><figure><img src="${report.referenceChart.path}" alt="${escapeHtml(report.referenceChart.title[lang])}"/><figcaption>${escapeHtml(report.referenceChart.caption[lang])}</figcaption></figure></div></section>` : ''}<section><h2>${t.files}</h2><div class="file-layout"><div class="file-list">${report.files.map(([ko, en, path]) => `<button type="button" class="file-select" data-path="${path}">${lang === 'ko' ? ko : en}</button>`).join('')}${(report.downloads || []).map(([ko, en, path]) => `<a class="file-select" href="${escapeHtml(path)}" download>${escapeHtml(lang === 'ko' ? ko : en)}</a>`).join('')}</div><div class="file-viewer"><div class="file-toolbar"><b id="file-name"></b><button type="button" id="copy-file" class="icon-button" aria-label="${t.copied}" title="${t.copied}"><span aria-hidden="true">⧉</span></button></div><pre id="file-content">${t.loading}</pre><p id="copy-status" class="sr-only" aria-live="polite"></p></div></div></section></div>`;

  document.querySelector('.brand').innerHTML = '<img src="/assets/brand/bt-logo.png" alt="BT Lab logo"/><span class="brand-copy">BT LAB<small>BACKTEST RESEARCH</small></span>';
  document.querySelector('#report').onchange = (event) => selectReport(event.target.value);
  document.querySelectorAll('[data-lang]').forEach((button) => { button.onclick = () => { lang = button.dataset.lang; render(); }; });
  const policyPnlSelect = document.querySelector('#policy-pnl-config');
  if (policyPnlSelect) policyPnlSelect.onchange = (event) => { selectedId = Number(event.target.value); render(); document.querySelector('#policy-pnl-config').focus({ preventScroll: true }); };
  document.querySelectorAll('.config-select').forEach((button) => { button.onclick = () => { selectedId = Number(button.dataset.id); render(); }; });
  const load = async (button) => { document.querySelector('#file-name').textContent = button.textContent; const output = document.querySelector('#file-content'); output.textContent = t.loading; try { const response = await fetch(button.dataset.path); output.textContent = response.ok ? await response.text() : 'Could not load file.'; } catch { output.textContent = 'Could not load file.'; } };
  document.querySelectorAll('button.file-select').forEach((button) => { button.onclick = () => load(button); });
  document.querySelector('#copy-file').onclick = async () => { const button = document.querySelector('#copy-file'); const status = document.querySelector('#copy-status'); try { await copyText(document.querySelector('#file-content').textContent); button.innerHTML = '<span aria-hidden="true">✓</span>'; status.textContent = t.copied; setTimeout(() => { if (document.querySelector('#copy-file') === button) button.innerHTML = '<span aria-hidden="true">⧉</span>'; }, 1400); } catch { status.textContent = t.failed; } };
  load(document.querySelector('button.file-select'));
}

if (typeof document !== 'undefined') render();

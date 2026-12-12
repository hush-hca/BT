# W-pattern neckline-retest reproduction guide

Prerequisites are Python 3.11 or newer, internet access to Binance's public spot API for an uncached run, and the pinned packages in `requirements.txt`. From this packaged study directory (`assets/daily-w-pattern-neckline-retest-2026-08-16/` in BT Lab), create a virtual environment with `python -m venv .venv`, then activate it with `. .venv/bin/activate` on macOS/Linux or `.\.venv\Scripts\Activate.ps1` in Windows PowerShell. Then run:

```text
python -m pip install -r requirements.txt
python backtest/run_backtest.py
```

On some Windows installations the Python launcher command is `py` instead of `python`. The run downloads or validates cached source candles, so it is not a zero-setup/offline reproduction.

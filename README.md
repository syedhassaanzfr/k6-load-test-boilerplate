# k6 Load Test Boilerplate

Ready-to-run [k6](https://k6.io/) load-testing boilerplate with reusable scenarios, environment-driven test profiles, shared thresholds, and a JSON summary export.

Works out of the box against k6's public demo site (`https://quickpizza.grafana.com`) — point it at your own app with `BASE_URL`.

## Structure

```
├── main.js                 # Entry point: options, setup/teardown, summary
├── config/
│   └── options.js          # Profiles: smoke, load, stress, spike, soak + thresholds
├── scenarios/
│   ├── homepage.js         # GET journey with a custom Trend metric
│   └── api.js              # GET + POST API journey with headers/payloads
└── utils/
    └── helpers.js          # checkResponse, think time, headers, data pickers
```

## Install k6

```bash
brew install k6          # macOS
# or: https://grafana.com/docs/k6/latest/set-up/install-k6/
```

## Run

```bash
k6 run main.js                                    # smoke test (1 VU, 30s)
k6 run -e PROFILE=load main.js                    # ramp to 20 VUs, 8 min
k6 run -e PROFILE=stress main.js                  # ramp to 200 VUs
k6 run -e PROFILE=spike main.js                   # sudden surge to 150 VUs
k6 run -e PROFILE=soak main.js                    # 20 VUs for 2 hours
```

Target your own application:

```bash
k6 run -e PROFILE=load -e BASE_URL=https://your-app.com main.js
```

## Profiles

| Profile | Shape | Purpose |
|---------|-------|---------|
| `smoke` | 1 VU × 30s | Script + system sanity check |
| `load` | ramp → 20 VUs steady | Normal expected traffic |
| `stress` | ramp → 200 VUs | Find the breaking point |
| `spike` | surge → 150 VUs | Sudden traffic burst & recovery |
| `soak` | 20 VUs × 2h | Leaks / degradation over time |

## Thresholds (fail the run when breached)

- `http_req_failed` < 1%
- `http_req_duration` p(95) < 800ms, p(99) < 1500ms
- `checks` pass rate > 99%

Edit them in `config/options.js`.

## Output

- Console: live progress + compact custom summary
- `summary.json`: full metrics for CI dashboards
- Add `--out json=results.json` or a Grafana/InfluxDB output for time-series analysis

## Extending

1. Add a new journey in `scenarios/` and call it from `main.js`.
2. Put shared logic (auth, headers, checks) in `utils/helpers.js`.
3. Add or tune profiles/thresholds in `config/options.js`.

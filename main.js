import { getOptions } from './config/options.js';
import { homepageScenario } from './scenarios/homepage.js';
import { apiScenario } from './scenarios/api.js';

/**
 * Entry point.
 *
 *   k6 run main.js                                   # smoke (default)
 *   k6 run -e PROFILE=load main.js                   # load profile
 *   k6 run -e PROFILE=stress -e BASE_URL=https://your-app.com main.js
 */
export const options = getOptions(__ENV.PROFILE || 'smoke');

export function setup() {
  console.log(`Profile: ${__ENV.PROFILE || 'smoke'} | Target: ${__ENV.BASE_URL || 'https://quickpizza.grafana.com'}`);
  return { startedAt: new Date().toISOString() };
}

export default function () {
  homepageScenario();
  apiScenario();
}

export function teardown(data) {
  console.log(`Run started at ${data.startedAt}, finished at ${new Date().toISOString()}`);
}

/** Write a JSON summary next to the console output. */
export function handleSummary(data) {
  return {
    'summary.json': JSON.stringify(data, null, 2),
    stdout: textSummary(data)
  };
}

function textSummary(data) {
  const m = data.metrics;
  const line = (k, v) => `  ${k.padEnd(28)} ${v}\n`;
  let out = '\n=== Summary ===\n';
  if (m.http_reqs) out += line('requests', m.http_reqs.values.count);
  if (m.http_req_failed) out += line('failed rate', `${(m.http_req_failed.values.rate * 100).toFixed(2)}%`);
  if (m.http_req_duration) {
    out += line('p(95) duration', `${m.http_req_duration.values['p(95)'].toFixed(0)}ms`);
    out += line('avg duration', `${m.http_req_duration.values.avg.toFixed(0)}ms`);
  }
  if (m.checks) out += line('checks passed', `${(m.checks.values.rate * 100).toFixed(2)}%`);
  return out;
}
